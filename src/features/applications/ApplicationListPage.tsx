import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { EmptyState } from '@/components/ui/EmptyState'
import { StatusBadge } from '@/components/StatusBadge'
import { SourceBadge } from '@/components/SourceBadge'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown'
import { useApplicationStore } from '@/stores/applicationStore'
import { useCompanyStore } from '@/stores/companyStore'
import { STATUS_LABELS } from '@/constants/status'
import { SOURCE_LABELS } from '@/constants/sources'
import { formatDate } from '@/lib/date'
import { Plus, Search, Briefcase, MoreVertical, Edit, Trash2, ExternalLink } from 'lucide-react'

export default function ApplicationListPage() {
  const applications = useApplicationStore((s) => s.applications)
  const deleteApplication = useApplicationStore((s) => s.deleteApplication)
  const getCompanyById = useCompanyStore((s) => s.getCompanyById)
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [sourceFilter, setSourceFilter] = useState('')
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    let list = [...applications]
    if (search) {
      const q = search.toLowerCase()
      list = list.filter((a) => {
        const company = getCompanyById(a.company_id)
        return (
          a.position.toLowerCase().includes(q) ||
          (company?.name.toLowerCase().includes(q) ?? false)
        )
      })
    }
    if (statusFilter) list = list.filter((a) => a.current_status === statusFilter)
    if (sourceFilter) list = list.filter((a) => a.source === sourceFilter)
    return list.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
  }, [applications, search, statusFilter, sourceFilter, getCompanyById])

  const statusOptions = Object.entries(STATUS_LABELS).map(([k, v]) => ({ value: k, label: v }))
  const sourceOptions = Object.entries(SOURCE_LABELS).map(([k, v]) => ({ value: k, label: v }))

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">投递记录</h1>
        <Button onClick={() => navigate('/applications/new')}>
          <Plus size={16} />
          <span>添加投递</span>
        </Button>
      </div>

      <Card className="p-4 mb-6">
        <div className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-[200px] relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <Input
              placeholder="搜索公司或职位..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select
            options={statusOptions}
            placeholderOption="全部状态"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-[160px]"
          />
          <Select
            options={sourceOptions}
            placeholderOption="全部渠道"
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="w-[160px]"
          />
        </div>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Briefcase size={48} />}
          title={applications.length === 0 ? '还没有投递记录' : '没有匹配的记录'}
          description={applications.length === 0 ? '点击上方按钮添加你的第一条投递记录' : '尝试调整筛选条件'}
          action={applications.length === 0 ? <Button onClick={() => navigate('/applications/new')}><Plus size={16} />添加投递</Button> : undefined}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((app) => {
            const company = getCompanyById(app.company_id)
            return (
              <Card key={app.id} className="p-4 surface-hover transition-shadow cursor-pointer" onClick={() => navigate(`/applications/${app.id}`)}>
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-base font-semibold text-ink-900 dark:text-ink-100 truncate">
                        {company?.name ?? '未知公司'}
                      </h3>
                      <span className="text-ink-400 dark:text-ink-500">·</span>
                      <span className="text-sm text-ink-600 dark:text-ink-400 truncate">{app.position}</span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <StatusBadge status={app.current_status} />
                      <SourceBadge source={app.source} />
                      <span className="text-xs text-ink-400 dark:text-ink-500">{formatDate(app.updated_at)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
                    {app.jd_url && (
                      <a href={app.jd_url} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg text-ink-400 hover:text-accent-500 hover:bg-ink-50 dark:hover:bg-ink-800 transition-colors">
                        <ExternalLink size={16} />
                      </a>
                    )}
                    <Dropdown trigger={<button className="p-2 rounded-lg text-ink-400 hover:text-ink-700 dark:hover:text-ink-300 hover:bg-ink-50 dark:hover:bg-ink-800 transition-colors cursor-pointer"><MoreVertical size={16} /></button>}>
                      <DropdownItem onClick={() => navigate(`/applications/${app.id}/edit`)}><Edit size={14} className="inline mr-2" />编辑</DropdownItem>
                      <DropdownItem onClick={() => setDeleteId(app.id)} danger><Trash2 size={14} className="inline mr-2" />删除</DropdownItem>
                    </Dropdown>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      <ConfirmDialog
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => { if (deleteId) { deleteApplication(deleteId); setDeleteId(null) } }}
        title="删除投递记录"
        message="确定要删除这条投递记录吗？此操作不可撤销。"
        confirmText="删除"
      />
    </div>
  )
}
