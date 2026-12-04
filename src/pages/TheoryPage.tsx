import { ComingSoon } from '@/components/common/ComingSoon'

export default function TheoryPage() {
  return (
    <ComingSoon
      title="Теория"
      description="Структурированные материалы по всем темам профильной математики: определения, формулы, примеры и типичные ошибки."
      items={[
        'Разделы экзамена и дерево тем с подтемами',
        'Статьи с формулами KaTeX и оглавлением',
        'Разобранные примеры и типичные ошибки',
        'Переход из статьи к задачам по теме',
      ]}
    />
  )
}
