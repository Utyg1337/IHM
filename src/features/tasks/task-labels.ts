import type { TaskAnswerType, TaskDifficulty } from '@/types/db'

export const DIFFICULTY_ORDER: TaskDifficulty[] = ['basic', 'advanced', 'expert']

export const DIFFICULTY_LABELS: Record<TaskDifficulty, string> = {
  basic: 'Базовая',
  advanced: 'Повышенная',
  expert: 'Высокая',
}

export const DIFFICULTY_BADGE: Record<TaskDifficulty, 'success' | 'warning' | 'danger'> = {
  basic: 'success',
  advanced: 'warning',
  expert: 'danger',
}

export const ANSWER_TYPE_LABELS: Record<TaskAnswerType, string> = {
  integer: 'Целое число',
  decimal: 'Число',
  fraction: 'Дробь',
  text: 'Текст',
}

export const ANSWER_TYPE_HINTS: Record<TaskAnswerType, string> = {
  integer: 'Введите целое число, например 42 или −7.',
  decimal: 'Введите число. Можно использовать запятую или точку: 0,5 или 0.5.',
  fraction: 'Введите обыкновенную дробь, например 5/12.',
  text: 'Введите ответ в указанном в задании формате.',
}

export function isTaskDifficulty(value: string | null): value is TaskDifficulty {
  return value === 'basic' || value === 'advanced' || value === 'expert'
}
