import { getSupabase } from '@/lib/supabase'
import { toAppError } from './errors'
import type {
  TheoryArticleDetails,
  TheoryArticleSummary,
  TheorySection,
  TheorySectionWithArticles,
} from '@/types/api'
import type { TheoryArticleRow, TheorySectionRow } from '@/types/db'

function mapSection(row: TheorySectionRow): TheorySection {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    sortOrder: row.sort_order,
  }
}

type ArticleSummaryRow = Pick<
  TheoryArticleRow,
  'id' | 'section_id' | 'slug' | 'title' | 'description' | 'sort_order'
>

function mapArticleSummary(
  row: ArticleSummaryRow,
  section: TheorySection,
): TheoryArticleSummary {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    sortOrder: row.sort_order,
    sectionSlug: section.slug,
    sectionTitle: section.title,
  }
}

export async function fetchTheorySections(): Promise<TheorySectionWithArticles[]> {
  const [sectionsResult, articlesResult] = await Promise.all([
    getSupabase()
      .from('theory_sections')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('title', { ascending: true }),
    getSupabase()
      .from('theory_articles')
      .select('id, section_id, slug, title, description, sort_order')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })
      .order('title', { ascending: true }),
  ])

  if (sectionsResult.error) throw toAppError(sectionsResult.error)
  if (articlesResult.error) throw toAppError(articlesResult.error)

  const sections = sectionsResult.data.map(mapSection)

  return sections.map((section) => ({
    ...section,
    articles: articlesResult.data
      .filter((article) => article.section_id === section.id)
      .map((article) => mapArticleSummary(article, section)),
  }))
}

export async function fetchTheorySection(
  sectionSlug: string,
): Promise<TheorySectionWithArticles | null> {
  const sectionResult = await getSupabase()
    .from('theory_sections')
    .select('*')
    .eq('slug', sectionSlug)
    .maybeSingle()

  if (sectionResult.error) throw toAppError(sectionResult.error)
  if (!sectionResult.data) return null

  const section = mapSection(sectionResult.data)

  const articlesResult = await getSupabase()
    .from('theory_articles')
    .select('id, section_id, slug, title, description, sort_order')
    .eq('section_id', section.id)
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('title', { ascending: true })

  if (articlesResult.error) throw toAppError(articlesResult.error)

  return {
    ...section,
    articles: articlesResult.data.map((article) => mapArticleSummary(article, section)),
  }
}

export async function fetchTheoryArticle(
  sectionSlug: string,
  articleSlug: string,
): Promise<TheoryArticleDetails | null> {
  const sectionResult = await getSupabase()
    .from('theory_sections')
    .select('*')
    .eq('slug', sectionSlug)
    .maybeSingle()

  if (sectionResult.error) throw toAppError(sectionResult.error)
  if (!sectionResult.data) return null

  const section = mapSection(sectionResult.data)

  const articleResult = await getSupabase()
    .from('theory_articles')
    .select('*')
    .eq('section_id', section.id)
    .eq('slug', articleSlug)
    .eq('is_published', true)
    .maybeSingle()

  if (articleResult.error) throw toAppError(articleResult.error)
  if (!articleResult.data) return null

  return {
    section,
    article: {
      ...mapArticleSummary(articleResult.data, section),
      contentMd: articleResult.data.content_md,
      relatedTopicSlugs: articleResult.data.related_topic_slugs,
    },
  }
}
