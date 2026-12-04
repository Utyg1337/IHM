import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { BarChart3, LogOut } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/common/PageHeader'
import { PageSkeleton } from '@/components/common/Skeletons'
import { ErrorState } from '@/components/common/ErrorState'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FieldError } from '@/features/auth/components/AuthCard'
import { useAuth } from '@/features/auth/auth-context'
import { profileFormSchema, type ProfileFormValues } from '@/features/auth/validation'
import { PracticeSummary } from '@/features/practice/PracticeSummary'
import { fetchProfile, updateProfile } from '@/services/profile.service'
import { queryKeys } from '@/services/queryKeys'
import { toAppError } from '@/services/errors'

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const GRADE_OPTIONS = ['8', '9', '10', '11', '12'] as const

export default function ProfilePage() {
  const { user } = useAuth()

  if (!user) return <PageSkeleton />

  return <ProfileView userId={user.id} email={user.email ?? ''} />
}

function ProfileView({ userId, email }: { userId: string; email: string }) {
  const navigate = useNavigate()
  const { signOut } = useAuth()
  const queryClient = useQueryClient()

  const profileQuery = useQuery({
    queryKey: queryKeys.profile(userId),
    queryFn: () => fetchProfile(userId),
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: { displayName: '', grade: '' },
  })

  useEffect(() => {
    const profile = profileQuery.data
    if (!profile) return

    reset({
      displayName: profile.displayName ?? '',
      grade: profile.grade ? (String(profile.grade) as ProfileFormValues['grade']) : '',
    })
  }, [profileQuery.data, reset])

  const saveMutation = useMutation({
    mutationFn: (values: ProfileFormValues) =>
      updateProfile(userId, {
        displayName: values.displayName || null,
        grade: values.grade === '' ? null : Number(values.grade),
      }),
    onSuccess: (profile) => {
      queryClient.setQueryData(queryKeys.profile(userId), profile)
      reset({
        displayName: profile.displayName ?? '',
        grade: profile.grade ? (String(profile.grade) as ProfileFormValues['grade']) : '',
      })
      toast.success('Профиль обновлён')
    },
    onError: (error) => toast.error(toAppError(error).message),
  })

  const onSubmit = handleSubmit((values) => saveMutation.mutate(values))

  const handleSignOut = async () => {
    try {
      await signOut()
      navigate('/')
      toast.success('Вы вышли из аккаунта')
    } catch (error) {
      toast.error(toAppError(error).message)
    }
  }

  if (profileQuery.isPending) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-10">
        <PageSkeleton />
      </div>
    )
  }

  if (profileQuery.isError) {
    return (
      <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-10">
        <PageHeader title="Профиль" />
        <ErrorState
          title="Не удалось загрузить профиль"
          description={toAppError(profileQuery.error).message}
          onRetry={() => void profileQuery.refetch()}
        />
      </div>
    )
  }

  const profile = profileQuery.data

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10">
      <PageHeader
        title="Профиль"
        description="Личные данные и настройки аккаунта."
        actions={
          <Link to="/statistics">
            <Button variant="outline">
              <BarChart3 aria-hidden="true" />
              Статистика и достижения
            </Button>
          </Link>
        }
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Аккаунт</CardTitle>
            <CardDescription>Данные, привязанные к аккаунту Supabase.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <dl className="space-y-3">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-muted-foreground">Логин</dt>
                <dd className="font-medium">{profile.username}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-muted-foreground">E-mail</dt>
                <dd className="truncate font-medium">{email}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-muted-foreground">Дата регистрации</dt>
                <dd className="font-medium">{dateFormatter.format(new Date(profile.createdAt))}</dd>
              </div>
            </dl>
            <Button variant="outline" className="w-full" onClick={handleSignOut}>
              <LogOut aria-hidden="true" />
              Выйти из аккаунта
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Личные данные</CardTitle>
            <CardDescription>Отображаемое имя и класс видны в статистике и Блице.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="space-y-4" noValidate>
              <div className="space-y-2">
                <Label htmlFor="displayName">Отображаемое имя</Label>
                <Input
                  id="displayName"
                  placeholder={profile.username}
                  aria-invalid={Boolean(errors.displayName)}
                  {...register('displayName')}
                />
                <FieldError message={errors.displayName?.message} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="grade">Класс</Label>
                <select
                  id="grade"
                  className="border-input bg-background focus-visible:border-ring focus-visible:ring-ring/30 flex h-10 w-full rounded-md border px-3 text-sm outline-none focus-visible:ring-2"
                  {...register('grade')}
                >
                  <option value="">Не указан</option>
                  {GRADE_OPTIONS.map((grade) => (
                    <option key={grade} value={grade}>
                      {grade} класс
                    </option>
                  ))}
                </select>
                <FieldError message={errors.grade?.message} />
              </div>

              <Button type="submit" disabled={!isDirty || saveMutation.isPending}>
                {saveMutation.isPending ? 'Сохраняем…' : 'Сохранить'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <PracticeSummary />
    </div>
  )
}
