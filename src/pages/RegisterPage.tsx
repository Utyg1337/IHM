import { ComingSoon } from '@/components/common/ComingSoon'

export default function RegisterPage() {
  return (
    <ComingSoon
      title="Регистрация"
      description="Создайте аккаунт, чтобы отслеживать прогресс и результаты."
      items={['Регистрация по e-mail', 'Подтверждение адреса', 'Автоматическое создание профиля']}
      badge="Форма регистрации появится на этапе 2 плана."
    />
  )
}
