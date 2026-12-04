import { ComingSoon } from '@/components/common/ComingSoon'

export default function ProfilePage() {
  return (
    <ComingSoon
      title="Профиль"
      description="Личная статистика, достижения и история решений."
      items={[
        'Общая статистика и точность ответов',
        'Прогресс по темам и номерам заданий',
        'Календарь активности и серия дней',
        'Достижения и история решений',
      ]}
      badge="Раздел в разработке (этап 6 плана)."
    />
  )
}
