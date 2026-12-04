import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { BookOpen, ChevronRight } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { ErrorState } from '@/components/common/ErrorState'
import { EmptyState } from '@/components/common/EmptyState'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { queryKeys } from '@/services/queryKeys'
import { fetchTheorySections } from '@/services/theory.service'
import { toAppError } from '@/services/errors'

export default function TheoryPage() {
  const sectionsQuery = useQuery({
    queryKey: queryKeys.theorySections(),
    queryFn: fetchTheorySections,
  })

  const totalArticles =
    sectionsQuery.data?.reduce((sum, section) => sum + section.articles.length, 0) ?? 0

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10">
      <PageHeader
        title="Теория"
        description="Структурированные материалы по темам профильной математики: определения, формулы, примеры и типичные ошибки."
      />

      {sectionsQuery.isError ? (
        <ErrorState
          title="Не удалось загрузить теорию"
          description={toAppError(sectionsQuery.error).message}
          onRetry={() => void sectionsQuery.refetch()}
        />
      ) : null}

      {sectionsQuery.isPending ? (
        <div className="space-y-4">
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      ) : null}

      {!sectionsQuery.isPending &&
      !sectionsQuery.isError &&
      totalArticles === 0 ? (
        <EmptyState
          title="Материалы пока не опубликованы"
          description="Статьи появятся после проверки содержания."
          icon={<BookOpen className="size-6" aria-hidden="true" />}
        />
      ) : null}

      {sectionsQuery.data?.map((section) => (
        <Card key={section.id}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <BookOpen className="text-primary size-5" aria-hidden="true" />
              <Link
                to={`/theory/${section.slug}`}
                className="underline-offset-4 hover:underline"
              >
                {section.title}
              </Link>
            </CardTitle>
            {section.description ? (
              <CardDescription>{section.description}</CardDescription>
            ) : null}
          </CardHeader>
          <CardContent>
            {section.articles.length === 0 ? (
              <p className="text-muted-foreground text-sm">В разделе пока нет статей.</p>
            ) : (
              <ul className="divide-y">
                {section.articles.map((article) => (
                  <li key={article.id}>
                    <Link
                      to={`/theory/${section.slug}/${article.slug}`}
                      className="group hover:bg-muted/50 flex items-start justify-between gap-4 rounded-md px-2 py-3 transition-colors"
                    >
                      <span className="min-w-0 space-y-1">
                        <span className="block font-medium">{article.title}</span>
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
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
