import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { EmptyState } from '@/components/ui/EmptyState'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { useCompanyStore } from '@/stores/companyStore'
import { useApplicationStore } from '@/stores/applicationStore'
import { useInterviewStore } from '@/stores/interviewStore'
import { useReviewStore } from '@/stores/reviewStore'
import { Plus, Search, Building2, MapPin, Trash2, Edit } from 'lucide-react'

export default function CompanyListPage() {
  const companies = useCompanyStore((s) => s.companies)
  const deleteCompany = useCompanyStore((s) => s.deleteCompany)
  const getApplicationsByCompany = useApplicationStore((s) => s.getApplicationsByCompany)
  const deleteApplicationsByCompany = useApplicationStore((s) => s.deleteApplicationsByCompany)
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = companies
    .filter((c) => !search || c.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => b.created_at.localeCompare(a.created_at))

  const handleDelete = (id: string) => {
    const apps = getApplicationsByCompany(id)
    const interviewStore = useInterviewStore.getState()
    const reviewStore = useReviewStore.getState()
    apps.forEach((a) => {
      interviewStore.deleteInterviewsByApplication(a.id)
      reviewStore.deleteReviewsByApplication(a.id)
    })
    deleteApplicationsByCompany(id)
    deleteCompany(id)
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">公司</h1>
        <Button onClick={() => navigate('/companies/new')}>
          <Plus size={16} />
          <span>添加公司</span>
        </Button>
      </div>

      <div className="relative max-w-sm mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <Input
          placeholder="搜索公司..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Building2 size={48} />}
          title={companies.length === 0 ? '还没有添加公司' : '没有匹配的公司'}
          description="添加你投递过的公司以开始追踪"
          action={companies.length === 0 ? <Button onClick={() => navigate('/companies/new')}><Plus size={16} />添加公司</Button> : undefined}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((c) => {
            const appCount = getApplicationsByCompany(c.id).length
            return (
              <Card key={c.id} className="p-5 hover:shadow-md transition-shadow cursor-pointer group" onClick={() => navigate(`/companies/${c.id}`)}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold text-lg shrink-0">
                      {c.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 truncate">{c.name}</h3>
                      {(c.industry || c.size) && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                          {[c.industry, c.size].filter(Boolean).join(' · ')}
                        </p>
                      )}
                      {c.location && (
                        <p className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1 mt-0.5">
                          <MapPin size={10} /> {c.location}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {appCount} 个投递岗位
                  </span>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
                    <button onClick={() => navigate(`/companies/${c.id}/edit`)} className="p-1.5 rounded-lg text-gray-400 hover:text-primary-500 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">
                      <Edit size={14} />
                    </button>
                    <button onClick={() => setDeleteId(c.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">
                      <Trash2 size={14} />
                    </button>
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
        onConfirm={() => { if (deleteId) handleDelete(deleteId); setDeleteId(null) }}
        title="删除公司"
        message="删除公司将同时删除该公司的所有投递记录、面试安排和笔记。此操作不可撤销。"
      />
    </div>
  )
}
