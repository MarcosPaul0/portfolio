import { createBrowserRouter, type RouteObject } from 'react-router-dom'

import { AppLayout } from '@/components/layout/app-layout'
import { HomePage } from '@/pages/home'
import { ProjectsPage } from '@/pages/projects'

export const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/projects', element: <ProjectsPage /> },
    ],
  },
]

export const router = createBrowserRouter(routes)
