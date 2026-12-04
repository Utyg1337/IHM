import type { ReactNode } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/common/PageHeader'

type ComingSoonProps = {
  title: string
  description: string
  items: string[]
  badge?: string
  children?: ReactNode
}

/** Временная заглушка раздела до реализации соответствующего этапа. */
export function ComingSoon({ title, description, items, badge, children }: ComingSoonProps) {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10">
      <PageHeader title={title} description={description} />
      <Card>
        <CardHeader>
          <CardTitle>Что появится в разделе</CardTitle>
          <CardDescription>
            {badge ?? 'Раздел находится в разработке в рамках плана проекта.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="text-muted-foreground list-inside list-disc space-y-1.5 text-sm">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {children}
        </CardContent>
      </Card>
    </div>
  )
}
