import { useParams } from 'react-router-dom'
import { ComingSoon } from '@/components/common/ComingSoon'

export default function TaskDetailPage() {
  const { taskId } = useParams<{ taskId: string }>()

  return (
    <ComingSoon
      title={`Задача ${taskId ?? ''}`}
      description="Условие задачи, подсказка и, после ответа, подробное решение."
      items={[
        'Условие с формулами и изображением',
        'Номер задания ЕГЭ, тема и сложность',
        'Решение — только после попытки',
      ]}
      badge="Раздел в разработке (этап 3 плана)."
    />
  )
}
