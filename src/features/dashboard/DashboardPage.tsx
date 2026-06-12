import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { useApplicationStore } from '@/stores/applicationStore'
import { useInterviewStore } from '@/stores/interviewStore'
import { useCompanyStore } from '@/stores/companyStore'
import {
  Briefcase, Calendar, CheckCircle, Clock,
  TrendingUp, Building2, PhoneCall, ArrowRight,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { formatDate, formatDateTime } from '@/lib/date'
import { cn } from '@/lib/cn'

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false)
  const s = useApplicationStore((s) => s.getApplicationStats)
  const applications = useApplicationStore((s) => s.applications)
  const interviews = useInterviewStore((s) => s.interviews)
  const getCompanyById = useCompanyStore((s) => s.getCompanyById)
  const getApplicationById = useApplicationStore((s) => s.getApplicationById)
  const companies = useCompanyStore((s) => s.companies)
  const navigate = useNavigate()

  useEffect(() => { setMounted(true) }, [])

  const stats = s()
  const upcoming = interviews
    .filter((i) => i.status === 'scheduled')
    .sort((a, b) => new Date(a.scheduled_at).getTime() - new Date(b.scheduled_at).getTime())
    .slice(0, 5)

  const recentApps = [...applications]
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
    .slice(0, 5)

  const statCards = [
    {
      label: '总投递',
      value: stats.total,
      subtitle: `${companies.length} 家公司`,
      icon: Briefcase,
      accent: 'from-accent-400 to-accent-600',
      bg: 'bg-accent-50 dark:bg-accent-500/10',
      iconColor: 'text-accent-500 dark:text-accent-400',
    },
    {
      label: '流程中',
      value: stats.byStatus.in_progress || 0,
      icon: TrendingUp,
      accent: 'from-blue-400 to-blue-600',
      bg: 'bg-blue-50 dark:bg-blue-400/10',
      iconColor: 'text-blue-500 dark:text-blue-400',
    },
    {
      label: '待反馈',
      value: stats.byStatus.pending_feedback || 0,
      icon: Clock,
      accent: 'from-amber-400 to-amber-600',
      bg: 'bg-amber-50 dark:bg-amber-400/10',
      iconColor: 'text-amber-500 dark:text-amber-400',
    },
    {
      label: 'Offer / 入职',
      value: (stats.byStatus.offer || 0) + (stats.byStatus.accepted || 0),
      subtitle: `通过率 ${stats.offerRate.toFixed(1)}%`,
      icon: CheckCircle,
      accent: 'from-sage-400 to-sage-600',
      bg: 'bg-sage-50 dark:bg-sage-400/10',
      iconColor: 'text-sage-500 dark:text-sage-400',
    },
    {
      label: '待面试',
      value: upcoming.length,
      icon: Calendar,
      accent: 'from-purple-400 to-purple-600',
      bg: 'bg-purple-50 dark:bg-purple-400/10',
      iconColor: 'text-purple-500 dark:text-purple-400',
    },
    {
      label: '已终止',
      value: (stats.byStatus.terminated || 0) + (stats.byStatus.withdrawn || 0),
      subtitle: `默拒率 ${stats.ghostedRate.toFixed(1)}%`,
      icon: PhoneCall,
      accent: 'from-terra-400 to-terra-600',
      bg: 'bg-terra-50 dark:bg-terra-400/10',
      iconColor: 'text-terra-500 dark:text-terra-400',
    },
  ]

  if (!mounted) {
    return (
      <div className="page-container">
        <div className="page-header"><Skeleton className="h-10 w-32" /></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-[120px] rounded-2xl" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">仪表盘</h1>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {statCards.map((stat, i) => {
          const Icon = stat.icon
          return (
            <Card
              key={stat.label}
              hover
              className={cn('p-5 group', `animate-in stagger-${i + 1}`)}
              onClick={() => {
                if (stat.label === '总投递') navigate('/applications')
                else if (stat.label === '待面试') navigate('/calendar')
                else if (stat.label === '流程中') navigate('/applications')
              }}
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-wider">
                    {stat.label}
                  </p>
                  <p className="stat-number text-3xl font-semibold text-ink-900 dark:text-ink-100">
                    {stat.value}
                  </p>
                  {stat.subtitle && (
                    <p className="text-[11px] text-ink-500">{stat.subtitle}</p>
                  )}
                </div>
                <div className={cn(
                  'p-3 rounded-xl border border-black/[0.04] dark:border-white/[0.04]',
                  stat.bg,
                  'group-hover:scale-105 transition-transform duration-300'
                )}>
                  <Icon size={22} className={cn(
                    'bg-gradient-to-br bg-clip-text text-transparent',
                    stat.accent
                  )} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Interviews */}
        <Card className="p-6 animate-in stagger-5">
          <div className="flex items-center justify-between mb-5">
            <h2>
              <span className="section-label">即将到来的面试</span>
            </h2>
            <button
              onClick={() => navigate('/calendar')}
              className="text-xs font-medium text-accent-500 dark:text-accent-400 hover:text-accent-600 dark:hover:text-accent-300 flex items-center gap-1 transition-colors cursor-pointer"
            >
              查看全部 <ArrowRight size={12} />
            </button>
          </div>
          {upcoming.length === 0 ? (
            <p className="text-sm text-ink-400 dark:text-ink-500 py-6 text-center">暂无即将到来的面试</p>
          ) : (
            <div className="space-y-2">
              {upcoming.map((i) => {
                const app = getApplicationById(i.application_id)
                const company = app ? getCompanyById(app.company_id) : null
                return (
                  <div
                    key={i.id}
                    onClick={() => navigate(`/applications/${i.application_id}`)}
                    className="flex items-center gap-4 p-3.5 rounded-xl cursor-pointer transition-all duration-200 hover:bg-ink-50 dark:hover:bg-ink-700/40 group/item"
                  >
                    <div className="h-11 w-11 rounded-xl bg-purple-50 dark:bg-purple-400/10 border border-purple-200 dark:border-purple-400/15 flex items-center justify-center shrink-0 group-hover/item:scale-105 transition-transform duration-200">
                      <Calendar size={20} className="text-purple-500 dark:text-purple-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-ink-900 dark:text-ink-100 truncate">
                        {company?.name ?? '未知'} — {app?.position ?? '未知'}
                      </p>
                      <p className="text-xs text-ink-500 mt-0.5">
                        {formatDateTime(i.scheduled_at)}
                      </p>
                    </div>
                    <ArrowRight size={14} className="text-ink-300 dark:text-ink-600 shrink-0 opacity-0 group-hover/item:opacity-100 transition-all duration-200" />
                  </div>
                )
              })}
            </div>
          )}
        </Card>

        {/* Recent Activity */}
        <Card className="p-6 animate-in stagger-6">
          <div className="flex items-center justify-between mb-5">
            <h2>
              <span className="section-label">最近更新</span>
            </h2>
            <button
              onClick={() => navigate('/applications')}
              className="text-xs font-medium text-accent-500 dark:text-accent-400 hover:text-accent-600 dark:hover:text-accent-300 flex items-center gap-1 transition-colors cursor-pointer"
            >
              查看全部 <ArrowRight size={12} />
            </button>
          </div>
          {recentApps.length === 0 ? (
            <p className="text-sm text-ink-400 dark:text-ink-500 py-6 text-center">暂无投递记录</p>
          ) : (
            <div className="space-y-2">
              {recentApps.map((a) => {
                const company = getCompanyById(a.company_id)
                return (
                  <div
                    key={a.id}
                    onClick={() => navigate(`/applications/${a.id}`)}
                    className="flex items-center gap-4 p-3.5 rounded-xl cursor-pointer transition-all duration-200 hover:bg-ink-50 dark:hover:bg-ink-700/40 group/item"
                  >
                    <div className="h-11 w-11 rounded-xl bg-accent-50 dark:bg-accent-500/10 border border-accent-200 dark:border-accent-500/15 flex items-center justify-center shrink-0 group-hover/item:scale-105 transition-transform duration-200">
                      <Building2 size={20} className="text-accent-500 dark:text-accent-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-ink-900 dark:text-ink-100 truncate">
                        {company?.name ?? '未知'} — {a.position}
                      </p>
                      <p className="text-xs text-ink-500 mt-0.5">
                        {formatDate(a.updated_at)} 更新
                      </p>
                    </div>
                    <ArrowRight size={14} className="text-ink-300 dark:text-ink-600 shrink-0 opacity-0 group-hover/item:opacity-100 transition-all duration-200" />
                  </div>
                )
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
