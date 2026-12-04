import { ComingSoon } from '@/components/common/ComingSoon'

export default function PracticeSetupPage() {
  return (
    <ComingSoon
      title="Практика"
      description="Настройка тренировочной сессии: номер задания, тема и уровень сложности."
      items={[
        'Выбор параметров сессии',
        'Проверка ответов на сервере',
        'Обратная связь и разбор решения',
        'Сохранение прогресса и статистики',
      ]}
      badge="Раздел в разработке (этап 5 плана)."
    />
  )
}
