import { ComingSoon } from '@/components/common/ComingSoon'

export default function LoginPage() {
  return (
    <ComingSoon
      title="Вход"
      description="Войдите, чтобы сохранять прогресс, статистику и участвовать в Блице."
      items={['Вход по e-mail и паролю', 'Восстановление пароля', 'Восстановление сессии между визитами']}
      badge="Формы входа появятся на этапе 2 плана."
    />
  )
}
