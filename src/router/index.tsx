import { lazy } from 'react'
import type { ComponentType } from 'react'

function lzy(fn: () => Promise<{ default: ComponentType }>) {
  return lazy(fn)
}

export const routes = [
  {
    path: '/',
    element: lzy(() => import('@/features/dashboard/DashboardPage')),
  },
  {
    path: '/applications',
    element: lzy(() => import('@/features/applications/ApplicationListPage')),
  },
  {
    path: '/applications/new',
    element: lzy(() => import('@/features/applications/ApplicationFormPage')),
  },
  {
    path: '/applications/:id',
    element: lzy(() => import('@/features/applications/ApplicationDetailPage')),
  },
  {
    path: '/applications/:id/edit',
    element: lzy(() => import('@/features/applications/ApplicationFormPage')),
  },
  {
    path: '/calendar',
    element: lzy(() => import('@/features/calendar/CalendarPage')),
  },
  {
    path: '/companies',
    element: lzy(() => import('@/features/companies/CompanyListPage')),
  },
  {
    path: '/companies/new',
    element: lzy(() => import('@/features/companies/CompanyFormPage')),
  },
  {
    path: '/companies/:id',
    element: lzy(() => import('@/features/companies/CompanyDetailPage')),
  },
  {
    path: '/companies/:id/edit',
    element: lzy(() => import('@/features/companies/CompanyFormPage')),
  },
  {
    path: '/settings',
    element: lzy(() => import('@/features/settings/SettingsPage')),
  },
]
