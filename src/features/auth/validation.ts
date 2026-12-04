import { z } from 'zod'

export const emailSchema = z
  .string()
  .trim()
  .min(1, 'Введите e-mail')
  .pipe(z.email('Некорректный e-mail'))

export const passwordSchema = z
  .string()
  .min(8, 'Пароль должен содержать не менее 8 символов')
  .max(72, 'Пароль должен содержать не более 72 символов')

export const usernameSchema = z
  .string()
  .trim()
  .regex(/^[A-Za-z0-9_]{3,32}$/, 'Латиница, цифры и подчёркивание, от 3 до 32 символов')

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Введите пароль'),
})

export const registerSchema = z
  .object({
    email: emailSchema,
    username: usernameSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Повторите пароль'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Пароли не совпадают',
    path: ['confirmPassword'],
  })

export const resetRequestSchema = z.object({
  email: emailSchema,
})

export const newPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Повторите пароль'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Пароли не совпадают',
    path: ['confirmPassword'],
  })

export const profileFormSchema = z.object({
  displayName: z.string().trim().max(64, 'Не более 64 символов'),
  grade: z.enum(['', '8', '9', '10', '11', '12']),
})

export type LoginValues = z.infer<typeof loginSchema>
export type RegisterValues = z.infer<typeof registerSchema>
export type ResetRequestValues = z.infer<typeof resetRequestSchema>
export type NewPasswordValues = z.infer<typeof newPasswordSchema>
export type ProfileFormValues = z.infer<typeof profileFormSchema>
