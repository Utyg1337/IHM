import { useParams } from 'react-router-dom'
import { ComingSoon } from '@/components/common/ComingSoon'

export default function PracticeSessionPage() {
  const { sessionId } = useParams<{ sessionId: string }>()

  return (
    <ComingSoon
      title="Тренировочная сессия"
      description="Решение заданий с проверкой ответов и разбором."
      items={[
        'Текущее задание и прогресс сессии',
        'Ввод ответа с учётом формата задания',
        'Итоги сессии и точность',
      ]}
      badge={`Сессия ${sessionId ?? ''} — раздел в разработке (этап 5 плана).`}
    />
  )
}
