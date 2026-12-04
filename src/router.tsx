import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { GuestOnlyRoute } from '@/features/auth/components/GuestOnlyRoute'
import { ProtectedRoute } from '@/features/auth/components/ProtectedRoute'

const HomePage = lazy(() => import('@/pages/HomePage'))
const TheoryPage = lazy(() => import('@/pages/TheoryPage'))
const TheoryTopicPage = lazy(() => import('@/pages/TheoryTopicPage'))
const TheoryArticlePage = lazy(() => import('@/pages/TheoryArticlePage'))
const TaskBankPage = lazy(() => import('@/pages/TaskBankPage'))
const TaskDetailPage = lazy(() => import('@/pages/TaskDetailPage'))
const PracticeSetupPage = lazy(() => import('@/pages/PracticeSetupPage'))
const PracticeSessionPage = lazy(() => import('@/pages/PracticeSessionPage'))
const BlitzLobbyPage = lazy(() => import('@/pages/BlitzLobbyPage'))
const BlitzMatchPage = lazy(() => import('@/pages/BlitzMatchPage'))
const StatisticsPage = lazy(() => import('@/pages/StatisticsPage'))
const ProfilePage = lazy(() => import('@/pages/ProfilePage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/RegisterPage'))
const ResetPasswordPage = lazy(() => import('@/pages/ResetPasswordPage'))
const AuthCallbackPage = lazy(() => import('@/pages/AuthCallbackPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

/** На GitHub Pages приложение живёт в подкаталоге, поэтому basename обязателен. */
const baseUrl = import.meta.env.BASE_URL
const basename = baseUrl === '/' ? undefined : baseUrl.replace(/\/$/, '')

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <AppLayout />,
      children: [
        { index: true, element: <HomePage /> },
        { path: 'theory', element: <TheoryPage /> },
        { path: 'theory/:section', element: <TheoryTopicPage /> },
        { path: 'theory/:section/:topic', element: <TheoryArticlePage /> },
        { path: 'tasks', element: <TaskBankPage /> },
        { path: 'tasks/:taskId', element: <TaskDetailPage /> },
        { path: 'reset-password', element: <ResetPasswordPage /> },
        { path: 'auth/callback', element: <AuthCallbackPage /> },
        {
          element: <GuestOnlyRoute />,
          children: [
            { path: 'login', element: <LoginPage /> },
            { path: 'register', element: <RegisterPage /> },
          ],
        },
        {
          element: <ProtectedRoute />,
          children: [
            { path: 'practice', element: <PracticeSetupPage /> },
            { path: 'practice/:sessionId', element: <PracticeSessionPage /> },
            { path: 'blitz', element: <BlitzLobbyPage /> },
            { path: 'blitz/match/:matchId', element: <BlitzMatchPage /> },
            { path: 'statistics', element: <StatisticsPage /> },
            { path: 'profile', element: <ProfilePage /> },
          ],
        },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  { basename },
)
