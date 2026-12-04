import { ComingSoon } from '@/components/common/ComingSoon'

export default function BlitzLobbyPage() {
  return (
    <ComingSoon
      title="Блиц"
      description="Соревновательный режим: два игрока решают одинаковые задания на скорость."
      items={[
        'Поиск соперника и приватные комнаты по коду',
        'Синхронные раунды и таймер по серверному времени',
        'Счёт под контролем сервера',
        'Восстановление матча после переподключения',
      ]}
      badge="Раздел в разработке (этап 7 плана)."
    />
  )
}
