import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { PageSkeleton } from '@/components/common/Skeletons'
import { ErrorState } from '@/components/common/ErrorState'
import { EmptyState } from '@/components/common/EmptyState'
import { Card, CardContent } from '@/components/ui/card'
import { queryKeys } from '@/services/queryKeys'
import { fetchTheorySection } from '@/services/theory.service'
import { toAppError } from '@/services/errors'

export default function TheoryTopicPage() {
  const { section: sectionSlug } = useParams<{ section: string }>()

  const sectionQuery = useQuery({
    queryKey: queryKeys.theorySection(sectionSlug ?? ''),
    queryFn: () => fetchTheorySection(sectionSlug ?? ''),
    enabled: Boolean(sectionSlug),
  })

  if (!sectionSlug) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10">
        <EmptyState title="Раздел не выбран" />
      </div>
    )
  }

  if (sectionQuery.isPending) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10">
        <PageSkeleton />
      </div>
    )
  }

  if (sectionQuery.isError) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10">
        <PageHeader title="Раздел теории" />
        <ErrorState
          title="Не удалось загрузить раздел"
          description={toAppError(sectionQuery.error).message}
          onRetry={() => void sectionQuery.refetch()}
        />
      </div>
    )
  }

  if (!sectionQuery.data) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10">
        <EmptyState
          title="Раздел не найден"
          description="Проверьте адрес страницы или вернитесь к списку разделов."
          action={
            <Link to="/theory" className="text-primary text-sm font-medium hover:underline">
              К теории
            </Link>
          }
        />
      </div>
    )
  }

  const section = sectionQuery.data

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-10">
      <div className="space-y-4">
        <Link
          to="/theory"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Все разделы теории
        </Link>
        <PageHeader title={section.title} description={section.description ?? undefined} />
      </div>

      {section.articles.length === 0 ? (
        <EmptyState
          title="В разделе пока нет статей"
          description="Материалы появятся после проверки содержания."
        />
      ) : (
        <div className="space-y-3">
          {section.articles.map((article) => (
            <Card key={article.id}>
              <CardContent className="p-0">
                <Link
                  to={`/theory/${section.slug}/${article.slug}`}
                  className="group flex items-start justify-between gap-4 p-5"
                >
                  <span className="min-w-0 space-y-1">
                    <span className="block text-base font-medium">{article.title}</span>
                    {article.description ? (
                      <span className="text-muted-foreground block text-sm">
                        {article.description}
                      </span>
                    ) : null}
                  </span>
                  <ChevronRight
                    className="text-muted-foreground group-hover:text-foreground mt-1 size-4 shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
