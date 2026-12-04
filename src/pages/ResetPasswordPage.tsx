import { ComingSoon } from '@/components/common/ComingSoon'

export default function ResetPasswordPage() {
  return (
    <ComingSoon
      title="Восстановление пароля"
      description="Отправим ссылку для сброса пароля на указанный адрес."
      items={['Запрос ссылки восстановления', 'Установка нового пароля']}
      badge="Раздел в разработке (этап 2 плана)."
    />
  )
}
