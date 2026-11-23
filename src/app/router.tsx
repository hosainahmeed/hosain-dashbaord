import { createBrowserRouter } from 'react-router-dom'
import { RouteError } from '@/app/RouteError'
import { AppLayout } from '@/components/layout/AppLayout'
import { Splash } from '@/components/layout/Splash'
import { RequireAuth } from '@/features/auth/components/RequireAuth'
import { LoginPage } from '@/features/auth/pages/LoginPage'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage />, errorElement: <RouteError /> },
  {
    element: <RequireAuth />,
    errorElement: <RouteError />,
    hydrateFallbackElement: <Splash />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            errorElement: <RouteError />,
            children: [
              {
                index: true,
                lazy: async () => ({ Component: (await import('@/features/overview/pages/OverviewPage')).OverviewPage }),
              },
              {
                path: 'chat',
                lazy: async () => ({ Component: (await import('@/features/chat/pages/ChatPage')).ChatPage }),
                children: [
                  {
                    index: true,
                    lazy: async () => ({
                      Component: (await import('@/features/chat/components/NoConversationSelected')).NoConversationSelected,
                    }),
                  },
                  {
                    path: ':id',
                    lazy: async () => ({
                      Component: (await import('@/features/chat/pages/ChatThreadPage')).ChatThreadPage,
                    }),
                  },
                ],
              },
              {
                path: 'visitors',
                lazy: async () => ({ Component: (await import('@/features/visitors/pages/VisitorsPage')).VisitorsPage }),
              },
              {
                path: 'visitors/:id',
                lazy: async () => ({
                  Component: (await import('@/features/visitors/pages/VisitorDetailPage')).VisitorDetailPage,
                }),
              },
              {
                path: 'links',
                lazy: async () => ({ Component: (await import('@/features/links/pages/LinksPage')).LinksPage }),
              },
              {
                path: 'notifications',
                lazy: async () => ({
                  Component: (await import('@/features/notifications/pages/NotificationsPage')).NotificationsPage,
                }),
              },
              {
                path: 'profile',
                lazy: async () => ({ Component: (await import('@/features/profile/pages/ProfilePage')).ProfilePage }),
              },
              {
                path: 'projects',
                lazy: async () => ({ Component: (await import('@/features/projects/pages/ProjectsPage')).ProjectsPage }),
              },
              {
                path: 'projects/new',
                lazy: async () => ({
                  Component: (await import('@/features/projects/pages/ProjectEditorPage')).ProjectEditorPage,
                }),
              },
              {
                path: 'projects/:id',
                lazy: async () => ({
                  Component: (await import('@/features/projects/pages/ProjectEditorPage')).ProjectEditorPage,
                }),
              },
              {
                path: 'experience',
                lazy: async () => ({
                  Component: (await import('@/features/experience/pages/ExperiencePage')).ExperiencePage,
                }),
              },
              {
                path: 'testimonials',
                lazy: async () => ({
                  Component: (await import('@/features/testimonials/pages/TestimonialsPage')).TestimonialsPage,
                }),
              },
              {
                path: 'skills',
                lazy: async () => ({ Component: (await import('@/features/skills/pages/SkillsPage')).SkillsPage }),
              },
              {
                path: 'messages',
                lazy: async () => ({ Component: (await import('@/features/messages/pages/MessagesPage')).MessagesPage }),
                children: [
                  {
                    index: true,
                    lazy: async () => ({
                      Component: (await import('@/features/messages/components/NoMessageSelected')).NoMessageSelected,
                    }),
                  },
                  {
                    path: ':id',
                    lazy: async () => ({
                      Component: (await import('@/features/messages/pages/MessageDetailPage')).MessageDetailPage,
                    }),
                  },
                ],
              },
              {
                path: 'settings',
                lazy: async () => ({ Component: (await import('@/features/settings/pages/SettingsPage')).SettingsPage }),
              },
              {
                path: 'account',
                lazy: async () => ({ Component: (await import('@/features/account/pages/AccountPage')).AccountPage }),
              },
              {
                path: '*',
                lazy: async () => ({ Component: (await import('@/app/NotFoundPage')).NotFoundPage }),
              },
            ],
          },
        ],
      },
    ],
  },
])
