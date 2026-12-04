import { useParams } from 'react-router-dom'
import { ComingSoon } from '@/components/common/ComingSoon'

export default function TheoryArticlePage() {
  const { topic } = useParams<{ topic: string }>()

  return (
    <ComingSoon
      title={`Тема: ${topic ?? 'не выбрана'}`}
      description="Статья с формулами, примерами и связью с практикой."
      items={[
        'Определения и условия применимости формул',
        'Разобранные примеры и типичные ошибки',
        'Оглавление статьи и навигация между темами',
      ]}
      badge="Раздел в разработке (этап 4 плана)."
    />
  )
}
