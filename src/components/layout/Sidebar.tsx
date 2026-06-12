import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { useUIStore } from '@/stores/uiStore'
import {
  LayoutDashboard,
  Briefcase,
  Calendar,
  Building2,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: '仪表盘' },
  { to: '/applications', icon: Briefcase, label: '投递记录' },
  { to: '/calendar', icon: Calendar, label: '面试日历' },
  { to: '/companies', icon: Building2, label: '公司' },
  { to: '/settings', icon: Settings, label: '设置' },
]

export function Sidebar() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed)
  const toggle = useUIStore((s) => s.toggleSidebar)
  const location = useLocation()

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen flex flex-col transition-all duration-300',
        'bg-white/90 dark:bg-ink-900/95 backdrop-blur-xl border-r border-black/[0.04] dark:border-white/[0.05]',
        collapsed ? 'w-[68px]' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-black/[0.04] dark:border-white/[0.04]">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-lg shadow-accent-500/20">
            S
          </div>
          {!collapsed && (
            <span
              className="text-lg font-bold whitespace-nowrap tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Submit
            </span>
          )}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-5 px-3 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = to === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(to)
          return (
            <NavLink
              key={to}
              to={to}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group',
                isActive
                  ? 'bg-accent-50 dark:bg-accent-500/10 text-accent-600 dark:text-accent-400 border border-accent-200 dark:border-accent-500/15 shadow-[0_0_20px_rgba(212,120,44,0.06)_inset]'
                  : 'text-ink-600 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-700/50'
              )}
            >
              <Icon
                size={20}
                className={cn(
                  'shrink-0 transition-colors duration-200',
                  isActive ? 'text-accent-500 dark:text-accent-400' : 'text-ink-400 dark:text-ink-500 group-hover:text-ink-700 dark:group-hover:text-ink-300'
                )}
              />
              {!collapsed && <span className="whitespace-nowrap">{label}</span>}
            </NavLink>
          )
        })}
      </nav>

      {/* Collapse button */}
      <div className="p-3 border-t border-black/[0.04] dark:border-white/[0.04]">
        <button
          onClick={toggle}
          className="w-full flex items-center justify-center p-2 rounded-xl text-ink-400 dark:text-ink-500 hover:text-ink-700 dark:hover:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-700/50 transition-all duration-200 cursor-pointer"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </aside>
  )
}
