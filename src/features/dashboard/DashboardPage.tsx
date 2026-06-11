import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { useApplicationStore } from '@/stores/applicationStore'
import { useInterviewStore } from '@/stores/interviewStore'
import { useCompanyStore } from '@/stores/companyStore'
import { Briefcase, Calendar, CheckCircle, Clock, TrendingUp, Building2, PhoneCall } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { formatDate, formatDateTime } from '@/lib/date'

interface Stat {
  label: string
  value: number | string
  icon: typeof Briefcase
  color: string
  subtitle?: string
}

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

  const statCards: Stat[] = [
    { label: '总投递', value: stats.total, icon: Briefcase, color: 'text-primary-600 bg-primary-100 dark:bg-primary-900/30', subtitle: `${companies.length} 家公司` },
    { label: '流程中', value: stats.byStatus.in_progress || 0, icon: TrendingUp, color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30' },
    { label: '待反馈', value: stats.byStatus.pending_feedback || 0, icon: Clock, color: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30' },
    { label: 'Offer/入职', value: (stats.byStatus.offer || 0) + (stats.byStatus.accepted || 0), icon: CheckCircle, color: 'text-green-600 bg-green-100 dark:bg-green-900/30', subtitle: `通过率 ${stats.offerRate.toFixed(1)}%` },
    { label: '待面试', value: upcoming.length, icon: Calendar, color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30' },
    { label: '已终止', value: (stats.byStatus.terminated || 0) + (stats.byStatus.withdrawn || 0), icon: PhoneCall, color: 'text-red-600 bg-red-100 dark:bg-red-900/30', subtitle: `默拒率 ${stats.ghostedRate.toFixed(1)}%` },
  ]

  if (!mounted) {
    return (
      <div className="page-container">
        <div className="page-header"><Skeleton className="h-8 w-40" /></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)}
        </div>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">仪表盘</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label} className="p-5 hover:shadow-md transition-shadow cursor-pointer" onClick={() => {
              if (stat.label === '总投递') navigate('/applications')
              else if (stat.label === '待面试') navigate('/calendar')
              else if (stat.label === '流程中') navigate('/applications')
            }}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1 text-gray-900 dark:text-gray-100">{stat.value}</p>
                  {stat.subtitle && (
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{stat.subtitle}</p>
                  )}
                </div>
                <div className={`p-2.5 rounded-lg ${stat.color}`}>
                  <Icon size={20} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">即将到来的面试</h2>
            <button onClick={() => navigate('/calendar')} className="text-sm text-primary-600 hover:text-primary-700 cursor-pointer">查看全部</button>
          </div>
          {upcoming.length === 0 ? (
            <p className="text-sm text-gray-400 dark:text-gray-500 py-4 text-center">暂无即将到来的面试</p>
          ) : (
            <div className="space-y-3">
              {upcoming.map((i) => {
                const app = getApplicationById(i.application_id)
                const company = app ? getCompanyById(app.company_id) : null
                return (
                  <div key={i.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-750" onClick={() => navigate(`/applications/${i.application_id}`)}>
                    <div className="h-10 w-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                      <Calendar size={18} className="text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{company?.name ?? '未知'} — {app?.position ?? '未知'}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{formatDateTime(i.scheduled_at)}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">最近更新</h2>
            <button onClick={() => navigate('/applications')} className="text-sm text-primary-600 hover:text-primary-700 cursor-pointer">查看全部</button>
          </div>
          {recentApps.length === 0 ? (
            <p className="text-sm text-gray-400 dark:text-gray-500 py-4 text-center">暂无投递记录</p>
          ) : (
            <div className="space-y-3">
              {recentApps.map((a) => {
                const company = getCompanyById(a.company_id)
                return (
                  <div key={a.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-750" onClick={() => navigate(`/applications/${a.id}`)}>
                    <div className="h-10 w-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                      <Building2 size={18} className="text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{company?.name ?? '未知'} — {a.position}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{formatDate(a.updated_at)} 更新</p>
                    </div>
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
