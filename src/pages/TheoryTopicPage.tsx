import { useParams } from 'react-router-dom'
import { ComingSoon } from '@/components/common/ComingSoon'

export default function TheoryTopicPage() {
  const { section } = useParams<{ section: string }>()

  return (
    <ComingSoon
      title={`Раздел: ${section ?? 'не выбран'}`}
      description="Список тем выбранного раздела с краткими описаниями и целями изучения."
      items={[
        'Темы раздела с порядком изучения',
        'Предварительные требования темы',
        'Переход к статье темы',
      ]}
      badge="Раздел в разработке (этап 4 плана)."
    />
  )
}
