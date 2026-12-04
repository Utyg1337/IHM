import { ComingSoon } from '@/components/common/ComingSoon'

export default function AuthCallbackPage() {
  return (
    <ComingSoon
      title="Подтверждение входа"
      description="Завершаем вход по ссылке из письма и возвращаем вас в приложение."
      items={['Обработка кода подтверждения Supabase Auth']}
      badge="Раздел в разработке (этап 2 плана)."
    />
  )
}
