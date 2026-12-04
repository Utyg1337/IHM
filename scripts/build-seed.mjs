/**
 * Сборка авторского контента в идемпотентную SQL-миграцию.
 *
 * Источники:
 *   content/topics.json
 *   content/tasks/<topic>.json
 *   content/theory/sections.json
 *   content/theory/<section>/<slug>.md
 *
 * Запуск:
 *   npm run content:build   — создать новую миграцию, если контент изменился
 *   npm run content:check   — проверить, что последняя миграция соответствует content/**
 */
import { createHash } from 'node:crypto'
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { join, relative } from 'node:path'
import katex from 'katex'
import { z } from 'zod'

const ROOT = process.cwd()
const CONTENT_DIR = join(ROOT, 'content')
const MIGRATIONS_DIR = join(ROOT, 'supabase', 'migrations')
const CONTENT_MARKER = '-- content-hash:'
const CHECK_MODE = process.argv.includes('--check')

const slugSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug: только латиница, цифры и дефис')

const topicSchema = z.object({
  slug: slugSchema,
  parentSlug: slugSchema.nullable().default(null),
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(500).nullable().default(null),
  examTaskNumbers: z.array(z.number().int().min(1).max(19)).default([]),
  sortOrder: z.number().int().min(0).max(100000).default(0),
})

const topicsFileSchema = z.object({
  topics: z.array(topicSchema).min(1),
})

const taskTopicSchema = z.object({
  slug: slugSchema,
  isPrimary: z.boolean().default(false),
})

const imageUrlSchema = z
  .string()
  .trim()
  .max(1000)
  .refine(
    (value) =>
      /^https?:\/\//i.test(value) || /^\/[A-Za-z0-9/_.-]+$/.test(value),
    'imageUrl: нужен http(s)-URL или путь от корня сайта',
  )

const taskSchema = z.object({
  slug: slugSchema,
  taskNumber: z.number().int().min(1).max(19),
  difficulty: z.enum(['basic', 'advanced', 'expert']),
  statementMd: z.string().trim().min(1).max(10000),
  answerType: z.enum(['integer', 'decimal', 'fraction', 'text']),
  correctAnswer: z.string().trim().min(1).max(200),
  solutionMd: z.string().trim().min(1).max(20000),
  imageUrl: imageUrlSchema.nullable().default(null),
  source: z.string().trim().max(300).nullable().default(null),
  isPublished: z.boolean().default(true),
  topics: z.array(taskTopicSchema).min(1),
})

const tasksFileSchema = z.object({
  tasks: z.array(taskSchema).min(1),
})

const sectionSchema = z.object({
  slug: slugSchema,
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(500).nullable().default(null),
  sortOrder: z.number().int().min(0).max(100000).default(0),
})

const sectionsFileSchema = z.object({
  sections: z.array(sectionSchema).min(1),
})

const theoryFrontmatterSchema = z.object({
  slug: slugSchema,
  section: slugSchema,
  title: z.string().trim().min(1).max(160),
  description: z.string().trim().max(500).nullable().default(null),
  sortOrder: z.number().int().min(0).max(100000).default(0),
  relatedTopics: z.array(slugSchema).default([]),
})

function fail(message) {
  console.error(`\nОшибка контента: ${message}\n`)
  process.exit(1)
}

async function readJson(path, schema) {
  let raw
  try {
    raw = await readFile(path, 'utf8')
  } catch {
    fail(`не найден файл ${relative(ROOT, path)}`)
  }

  let json
  try {
    json = JSON.parse(raw)
  } catch (error) {
    fail(`${relative(ROOT, path)}: некорректный JSON (${error.message})`)
  }

  const parsed = schema.safeParse(json)
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || '<root>'}: ${issue.message}`)
      .join('\n')
    fail(`${relative(ROOT, path)}:\n${details}`)
  }
  return parsed.data
}

/** Простой YAML-парсер для frontmatter: скаляры, null, числа и списки строк. */
function parseFrontmatter(source, filePath) {
  const normalized = source.replace(/\r\n/g, '\n')
  if (!normalized.startsWith('---\n')) {
    fail(`${relative(ROOT, filePath)}: frontmatter должен начинаться с ---`)
  }

  const end = normalized.indexOf('\n---', 4)
  if (end === -1) {
    fail(`${relative(ROOT, filePath)}: не найден закрывающий ---`)
  }

  const header = normalized.slice(4, end)
  const body = normalized.slice(end + 4).replace(/^\n/, '')
  const data = {}
  let listKey = null

  for (const rawLine of header.split('\n')) {
    const line = rawLine.trimEnd()
    if (!line.trim()) continue

    const listItem = line.match(/^\s+-\s+(.+)$/)
    if (listItem && listKey) {
      data[listKey].push(parseScalar(listItem[1]))
      continue
    }

    const pair = line.match(/^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/)
    if (!pair) {
      fail(`${relative(ROOT, filePath)}: не удалось разобрать строку frontmatter «${line}»`)
    }

    const [, key, rawValue] = pair
    if (rawValue === '') {
      data[key] = []
      listKey = key
      continue
    }

    data[key] = parseScalar(rawValue)
    listKey = null
  }

  return { data, body }
}

function parseScalar(value) {
  const trimmed = value.trim()
  if (trimmed === 'null' || trimmed === '~') return null
  if (trimmed === 'true') return true
  if (trimmed === 'false') return false
  if (/^-?\d+$/.test(trimmed)) return Number(trimmed)
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1)
  }
  return trimmed
}

function assertAnswerFormat(task) {
  const answer = task.correctAnswer.replace(',', '.')

  if (task.answerType === 'integer' && !/^-?\d+$/.test(answer)) {
    fail(`task ${task.slug}: answerType=integer, но ответ «${task.correctAnswer}» не целое число`)
  }
  if (task.answerType === 'decimal' && !/^-?\d+(?:\.\d+)?$/.test(answer)) {
    fail(`task ${task.slug}: answerType=decimal, но ответ «${task.correctAnswer}» не число`)
  }
  if (task.answerType === 'fraction') {
    const match = answer.match(/^(-?\d+)\/(\d+)$/)
    if (!match || Number(match[2]) === 0) {
      fail(`task ${task.slug}: answerType=fraction, но ответ «${task.correctAnswer}» не дробь`)
    }
  }
}

function validateMath(markdown, context) {
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, '')
  const display = [...withoutCode.matchAll(/\$\$([\s\S]*?)\$\$/g)]
  const inlineSource = withoutCode.replace(/\$\$[\s\S]*?\$\$/g, '')
  const inline = [...inlineSource.matchAll(/(?<!\\)\$([^$\n]+?)\$/g)]

  for (const match of [...display, ...inline]) {
    const formula = match[1].trim()
    if (!formula) continue
    try {
      katex.renderToString(formula, {
        throwOnError: true,
        strict: 'ignore',
        displayMode: match[0].startsWith('$$'),
      })
    } catch (error) {
      fail(`${context}: ошибка KaTeX в формуле «${formula}» — ${error.message}`)
    }
  }
}

function orderTopics(topics) {
  const bySlug = new Map(topics.map((topic) => [topic.slug, topic]))
  const visited = new Set()
  const visiting = new Set()
  const ordered = []

  function visit(topic) {
    if (visited.has(topic.slug)) return
    if (visiting.has(topic.slug)) {
      fail(`topics: цикл в дереве тем через «${topic.slug}»`)
    }
    visiting.add(topic.slug)

    if (topic.parentSlug) {
      const parent = bySlug.get(topic.parentSlug)
      if (!parent) {
        fail(`topics: у темы «${topic.slug}» нет родителя «${topic.parentSlug}»`)
      }
      visit(parent)
    }

    visiting.delete(topic.slug)
    visited.add(topic.slug)
    ordered.push(topic)
  }

  topics.forEach(visit)
  return ordered
}

function sqlText(value) {
  if (value === null || value === undefined) return 'null'
  return `'${String(value).replace(/'/g, "''")}'`
}

function sqlSmallintArray(values) {
  if (values.length === 0) return `'{}'::smallint[]`
  return `array[${values.join(', ')}]::smallint[]`
}

function sqlTextArray(values) {
  if (values.length === 0) return `'{}'::text[]`
  return `array[${values.map(sqlText).join(', ')}]::text[]`
}

function hashContent(payload) {
  return createHash('sha256').update(JSON.stringify(payload)).digest('hex').slice(0, 16)
}

async function loadContent() {
  const topics = orderTopics((await readJson(join(CONTENT_DIR, 'topics.json'), topicsFileSchema)).topics)
  const topicSlugs = new Set(topics.map((topic) => topic.slug))

  const sections = (await readJson(join(CONTENT_DIR, 'theory', 'sections.json'), sectionsFileSchema))
    .sections
  const sectionSlugs = new Set(sections.map((section) => section.slug))

  const taskFiles = (await readdir(join(CONTENT_DIR, 'tasks')))
    .filter((file) => file.endsWith('.json'))
    .sort()

  const tasks = []
  for (const file of taskFiles) {
    const filePath = join(CONTENT_DIR, 'tasks', file)
    const parsed = await readJson(filePath, tasksFileSchema)
    for (const task of parsed.tasks) {
      if (tasks.some((item) => item.slug === task.slug)) {
        fail(`tasks: повторяющийся slug «${task.slug}» в ${relative(ROOT, filePath)}`)
      }

      const primaries = task.topics.filter((topic) => topic.isPrimary)
      if (primaries.length !== 1) {
        fail(`task ${task.slug}: должна быть ровно одна основная тема`)
      }

      for (const topic of task.topics) {
        if (!topicSlugs.has(topic.slug)) {
          fail(`task ${task.slug}: неизвестная тема «${topic.slug}»`)
        }
      }

      assertAnswerFormat(task)
      validateMath(task.statementMd, `task ${task.slug} (условие)`)
      validateMath(task.solutionMd, `task ${task.slug} (решение)`)
      tasks.push(task)
    }
  }

  const articles = []
  const articleDirs = (await readdir(join(CONTENT_DIR, 'theory'), { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()

  for (const directory of articleDirs) {
    if (!sectionSlugs.has(directory)) {
      fail(`theory: папка «${directory}» не описана в content/theory/sections.json`)
    }

    const files = (await readdir(join(CONTENT_DIR, 'theory', directory)))
      .filter((file) => file.endsWith('.md'))
      .sort()

    for (const file of files) {
      const filePath = join(CONTENT_DIR, 'theory', directory, file)
      const source = await readFile(filePath, 'utf8')
      const { data, body } = parseFrontmatter(source, filePath)
      const parsed = theoryFrontmatterSchema.safeParse(data)
      if (!parsed.success) {
        const details = parsed.error.issues
          .map((issue) => `${issue.path.join('.') || '<root>'}: ${issue.message}`)
          .join('\n')
        fail(`${relative(ROOT, filePath)}:\n${details}`)
      }

      const article = parsed.data
      if (article.section !== directory) {
        fail(`${relative(ROOT, filePath)}: section=${article.section}, а папка ${directory}`)
      }
      if (!body.trim()) {
        fail(`${relative(ROOT, filePath)}: пустое содержимое статьи`)
      }
      if (articles.some((item) => item.section === article.section && item.slug === article.slug)) {
        fail(`theory: повторяющийся slug «${article.section}/${article.slug}»`)
      }
      for (const topicSlug of article.relatedTopics) {
        if (!topicSlugs.has(topicSlug)) {
          fail(`${relative(ROOT, filePath)}: неизвестная тема «${topicSlug}»`)
        }
      }

      validateMath(body, relative(ROOT, filePath))
      articles.push({ ...article, contentMd: body.trim() })
    }
  }

  for (const section of sections) {
    if (!articles.some((article) => article.section === section.slug)) {
      fail(`theory: раздел «${section.slug}» не содержит статей`)
    }
  }

  return { topics, tasks, sections, articles }
}

function buildSql({ topics, tasks, sections, articles }) {
  const digest = hashContent({ topics, tasks, sections, articles })
  const lines = [
    '-- ВНИМАНИЕ: файл сгенерирован scripts/build-seed.mjs.',
    '-- Правьте content/**, затем выполните npm run content:build.',
    `-- content-hash: ${digest}`,
    '',
    '-- Темы: сначала родители, затем подтемы.',
  ]

  for (const topic of topics) {
    const parent =
      topic.parentSlug === null
        ? 'null'
        : `(select id from public.topics where slug = ${sqlText(topic.parentSlug)})`

    lines.push(
      `insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)`,
      `values (${sqlText(topic.slug)}, ${parent}, ${sqlText(topic.title)}, ${sqlText(topic.description)}, ${sqlSmallintArray(topic.examTaskNumbers)}, ${topic.sortOrder})`,
      'on conflict (slug) do update set',
      '  parent_id = excluded.parent_id,',
      '  title = excluded.title,',
      '  description = excluded.description,',
      '  exam_task_numbers = excluded.exam_task_numbers,',
      '  sort_order = excluded.sort_order;',
      '',
    )
  }

  lines.push('-- Разделы теории.')
  for (const section of sections) {
    lines.push(
      `insert into public.theory_sections (slug, title, description, sort_order)`,
      `values (${sqlText(section.slug)}, ${sqlText(section.title)}, ${sqlText(section.description)}, ${section.sortOrder})`,
      'on conflict (slug) do update set',
      '  title = excluded.title,',
      '  description = excluded.description,',
      '  sort_order = excluded.sort_order;',
      '',
    )
  }

  lines.push('-- Статьи теории.')
  for (const article of articles) {
    lines.push(
      `insert into public.theory_articles (section_id, slug, title, description, content_md, related_topic_slugs, sort_order, is_published)`,
      `values ((select id from public.theory_sections where slug = ${sqlText(article.section)}), ${sqlText(article.slug)}, ${sqlText(article.title)}, ${sqlText(article.description)}, ${sqlText(article.contentMd)}, ${sqlTextArray(article.relatedTopics)}, ${article.sortOrder}, true)`,
      'on conflict (section_id, slug) do update set',
      '  title = excluded.title,',
      '  description = excluded.description,',
      '  content_md = excluded.content_md,',
      '  related_topic_slugs = excluded.related_topic_slugs,',
      '  sort_order = excluded.sort_order,',
      '  is_published = excluded.is_published;',
      '',
    )
  }

  lines.push('-- Задания.')
  for (const task of tasks) {
    lines.push(
      `insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)`,
      `values (${sqlText(task.slug)}, ${task.taskNumber}, ${sqlText(task.difficulty)}, ${sqlText(task.statementMd)}, ${sqlText(task.answerType)}, ${sqlText(task.imageUrl)}, ${sqlText(task.source)}, ${task.isPublished})`,
      'on conflict (slug) do update set',
      '  task_number = excluded.task_number,',
      '  difficulty = excluded.difficulty,',
      '  statement_md = excluded.statement_md,',
      '  answer_type = excluded.answer_type,',
      '  image_url = excluded.image_url,',
      '  source = excluded.source,',
      '  is_published = excluded.is_published;',
      '',
      `insert into public.task_answers (task_id, correct_answer)`,
      `values ((select id from public.tasks where slug = ${sqlText(task.slug)}), ${sqlText(task.correctAnswer)})`,
      'on conflict (task_id) do update set correct_answer = excluded.correct_answer;',
      '',
      `insert into public.task_solutions (task_id, solution_md)`,
      `values ((select id from public.tasks where slug = ${sqlText(task.slug)}), ${sqlText(task.solutionMd)})`,
      'on conflict (task_id) do update set solution_md = excluded.solution_md;',
      '',
      `delete from public.task_topics where task_id = (select id from public.tasks where slug = ${sqlText(task.slug)});`,
    )

    const values = task.topics
      .map(
        (topic) =>
          `((select id from public.tasks where slug = ${sqlText(task.slug)}), (select id from public.topics where slug = ${sqlText(topic.slug)}), ${topic.isPrimary})`,
      )
      .join(',\n  ')
    lines.push(
      `insert into public.task_topics (task_id, topic_id, is_primary) values`,
      `  ${values};`,
      '',
    )
  }

  return `${lines.join('\n').trimEnd()}\n`
}

/** Миграции контента: только файлы с маркером content-hash. */
async function findContentMigrations() {
  const files = (await readdir(MIGRATIONS_DIR))
    .filter((file) => /^\d+_content_seed\.sql$/.test(file))
    .sort()

  const migrations = []
  for (const file of files) {
    const source = (await readFile(join(MIGRATIONS_DIR, file), 'utf8')).replace(/\r\n/g, '\n')
    if (!source.includes(CONTENT_MARKER)) continue
    migrations.push({
      file,
      version: file.slice(0, file.indexOf('_')),
      source,
    })
  }

  return migrations.sort((a, b) => (BigInt(a.version) < BigInt(b.version) ? -1 : 1))
}

/** Версия новой миграции: текущий UTC-штамп, но строго больше предыдущей. */
function nextVersion(latest) {
  const stamp = new Date().toISOString().replace(/\D/g, '').slice(0, 14)
  if (!latest || BigInt(stamp) > BigInt(latest.version)) return stamp
  return (BigInt(latest.version) + 1n).toString()
}

const content = await loadContent()
const sql = buildSql(content)
const summary =
  `Тем: ${content.topics.length}, заданий: ${content.tasks.length}, ` +
  `разделов теории: ${content.sections.length}, статей: ${content.articles.length}`

const migrations = await findContentMigrations()
const latest = migrations.at(-1)

if (CHECK_MODE) {
  if (!latest) {
    fail('не найдена миграция контента. Выполните npm run content:build')
  }
  if (latest.source !== sql) {
    fail(
      `контент изменился, а последняя миграция ${latest.file} устарела. ` +
        'Выполните npm run content:build и закоммитьте новую миграцию',
    )
  }
  console.log(`Контент соответствует ${latest.file}. ${summary}`)
} else if (latest && latest.source === sql) {
  console.log(`Контент не изменился, миграция ${latest.file} актуальна. ${summary}`)
} else {
  const file = `${nextVersion(latest)}_content_seed.sql`
  await writeFile(join(MIGRATIONS_DIR, file), sql, 'utf8')
  console.log(`Создана миграция supabase/migrations/${file}. ${summary}`)
}
