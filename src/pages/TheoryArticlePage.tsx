import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { PageSkeleton } from '@/components/common/Skeletons'
import { ErrorState } from '@/components/common/ErrorState'
import { EmptyState } from '@/components/common/EmptyState'
import { RichText } from '@/components/content/RichText'
import { TableOfContents } from '@/components/content/TableOfContents'
import { extractHeadings } from '@/components/content/headings'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { queryKeys } from '@/services/queryKeys'
import { fetchTheoryArticle } from '@/services/theory.service'
import { fetchTopics } from '@/services/topics.service'
import { toAppError } from '@/services/errors'

export default function TheoryArticlePage() {
  const { section: sectionSlug, topic: articleSlug } = useParams<{
    section: string
    topic: string
  }>()

  const articleQuery = useQuery({
    queryKey: queryKeys.theoryArticle(sectionSlug ?? '', articleSlug ?? ''),
    queryFn: () => fetchTheoryArticle(sectionSlug ?? '', articleSlug ?? ''),
    enabled: Boolean(sectionSlug && articleSlug),
  })

  const topicsQuery = useQuery({
    queryKey: queryKeys.topics(),
    queryFn: fetchTopics,
  })

  if (!sectionSlug || !articleSlug) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10">
        <EmptyState title="Статья не выбрана" />
      </div>
    )
  }

  if (articleQuery.isPending) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-10">
        <PageSkeleton />
      </div>
    )
  }

  if (articleQuery.isError) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10">
        <PageHeader title="Статья теории" />
        <ErrorState
          title="Не удалось загрузить статью"
          description={toAppError(articleQuery.error).message}
          onRetry={() => void articleQuery.refetch()}
        />
      </div>
    )
  }

  if (!articleQuery.data) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10">
        <EmptyState
          title="Статья не найдена"
          description="Возможно, материал снят с публикации или ссылка устарела."
          action={
            <Link to="/theory" className="text-primary text-sm font-medium hover:underline">
              К теории
            </Link>
          }
        />
      </div>
    )
  }

  const { section, article } = articleQuery.data
  const headings = extractHeadings(article.contentMd)
  const relatedTopics = article.relatedTopicSlugs.map((slug) => ({
    slug,
    title: topicsQuery.data?.find((topic) => topic.slug === slug)?.title ?? slug,
  }))

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10">
      <nav aria-label="Хлебные крошки" className="text-muted-foreground flex flex-wrap text-sm">
        <Link to="/theory" className="hover:text-foreground">
          Теория
        </Link>
        <ChevronRight className="mx-1 size-4" aria-hidden="true" />
        <Link to={`/theory/${section.slug}`} className="hover:text-foreground">
          {section.title}
        </Link>
        <ChevronRight className="mx-1 size-4" aria-hidden="true" />
        <span className="text-foreground">{article.title}</span>
      </nav>

      <PageHeader title={article.title} description={article.description ?? undefined} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-start">
        <Card className="min-w-0">
          <CardContent className="p-5 sm:p-7">
            {headings.length > 0 ? (
              <div className="mb-8 rounded-lg border p-4 lg:hidden">
                <TableOfContents items={headings} />
              </div>
            ) : null}
            <RichText>{article.contentMd}</RichText>
          </CardContent>
        </Card>

        <aside className="space-y-4 lg:sticky lg:top-24">
          {headings.length > 0 ? (
            <Card className="hidden lg:block">
              <CardContent className="p-5">
                <TableOfContents items={headings} />
              </CardContent>
            </Card>
          ) : null}

          <Card>
            <CardHeader className="p-5 pb-3">
              <p className="text-sm font-medium">Практика</p>
            </CardHeader>
            <CardContent className="space-y-3 p-5 pt-0">
              {relatedTopics.length === 0 ? (
                <p className="text-muted-foreground text-sm">
                  Связанные задания пока не указаны.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {relatedTopics.map((topic) => (
                    <Link key={topic.slug} to={`/tasks?topic=${encodeURIComponent(topic.slug)}`}>
                      <Badge>{topic.title}</Badge>
                    </Link>
                  ))}
                </div>
              )}
              <Link
                to={`/theory/${section.slug}`}
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Все статьи раздела
              </Link>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  )
}
