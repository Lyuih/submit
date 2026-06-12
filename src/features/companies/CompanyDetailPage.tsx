import { useParams, useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { StatusBadge } from '@/components/StatusBadge'
import { SourceBadge } from '@/components/SourceBadge'
import { useCompanyStore } from '@/stores/companyStore'
import { useApplicationStore } from '@/stores/applicationStore'
import { formatDate } from '@/lib/date'
import { ArrowLeft, Edit, Plus, MapPin, Building2, Briefcase } from 'lucide-react'

export default function CompanyDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  // Defensive: get company by reading from the full list
  const companies = useCompanyStore((s) => s.companies)
  const company = companies.find((c) => c.id === id)

  // Get applications for this company
  const applications = useApplicationStore((s) =>
    id ? s.applications.filter((a) => a.company_id === id) : []
  )

  if (!id) {
    return (
      <div className="page-container">
        <EmptyState title="无效链接" description="缺少公司 ID 参数" action={<Button onClick={() => navigate('/companies')}><ArrowLeft size={16} />返回列表</Button>} />
      </div>
    )
  }

  if (!company) {
    return (
      <div className="page-container">
        <EmptyState title="未找到公司" description={`ID: ${id}`} action={<Button onClick={() => navigate('/companies')}><ArrowLeft size={16} />返回列表</Button>} />
      </div>
    )
  }

  return (
    <div className="page-container max-w-3xl">
      <button onClick={() => navigate('/companies')} className="flex items-center gap-1 text-sm text-ink-500 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-200 mb-3 cursor-pointer">
        <ArrowLeft size={16} /> 返回列表
      </button>

      <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-ink-900 dark:text-ink-100">{company.name}</h1>
          <div className="flex flex-wrap gap-3 mt-2 text-sm text-ink-500 dark:text-ink-400">
            {company.industry && <span className="flex items-center gap-1"><Building2 size={14} />{company.industry}</span>}
            {company.size && <span className="flex items-center gap-1"><Building2 size={14} />{company.size}</span>}
            {company.location && <span className="flex items-center gap-1"><MapPin size={14} />{company.location}</span>}
          </div>
          {company.notes && <p className="mt-3 text-sm text-ink-600 dark:text-ink-400">{company.notes}</p>}
        </div>
        <Button variant="outline" size="sm" onClick={() => navigate(`/companies/${company.id}/edit`)}>
          <Edit size={14} /> 编辑
        </Button>
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-ink-900 dark:text-ink-100">投递岗位 ({applications.length})</h2>
        <Button size="sm" onClick={() => navigate(`/applications/new?company=${company.id}`)}>
          <Plus size={14} /> 新投递
        </Button>
      </div>

      {applications.length === 0 ? (
        <EmptyState
          icon={<Briefcase size={48} />}
          title="暂无投递记录"
          description="还没有向这家公司投递任何岗位"
        />
      ) : (
        <div className="space-y-3">
          {applications.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()).map((app) => (
            <Card key={app.id} className="p-4 cursor-pointer" hover onClick={() => navigate(`/applications/${app.id}`)}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-ink-900 dark:text-ink-100">{app.position}</h3>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <StatusBadge status={app.current_status} />
                    <SourceBadge source={app.source} />
                    <span className="text-xs text-ink-400">{formatDate(app.created_at)}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
