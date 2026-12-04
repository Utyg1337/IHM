import { useParams } from 'react-router-dom'
import { ComingSoon } from '@/components/common/ComingSoon'

export default function BlitzMatchPage() {
  const { matchId } = useParams<{ matchId: string }>()

  return (
    <ComingSoon
      title="Матч Блица"
      description="Раунды, таймер и счёт, подтверждённые сервером."
      items={[
        'Условие раунда и ввод ответа',
        'Соперник и текущий счёт',
        'Результаты раундов и итог матча',
      ]}
      badge={`Матч ${matchId ?? ''} — раздел в разработке (этап 7 плана).`}
    />
  )
}
