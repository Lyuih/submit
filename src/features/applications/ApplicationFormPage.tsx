import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import type { ApplicationFormData } from '@/types/application'
import { useApplicationStore } from '@/stores/applicationStore'
import { useCompanyStore } from '@/stores/companyStore'
import { useTemplateStore } from '@/stores/templateStore'
import { SOURCE_OPTIONS } from '@/constants/sources'
import { toast } from '@/components/ui/Toast'
import { ArrowLeft, Plus } from 'lucide-react'

export default function ApplicationFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEdit = !!id
  const navigate = useNavigate()

  const applications = useApplicationStore((s) => s.applications)
  const existing = id ? applications.find((a) => a.id === id) : undefined
  const addApplication = useApplicationStore((s) => s.addApplication)
  const updateApplication = useApplicationStore((s) => s.updateApplication)
  const companies = useCompanyStore((s) => s.companies)
  const addCompany = useCompanyStore((s) => s.addCompany)
  const templates = useTemplateStore((s) => s.templates)
  const defaultTemplate = useTemplateStore((s) => s.getDefaultTemplate())

  const [companyId, setCompanyId] = useState(existing?.company_id || '')
  const [position, setPosition] = useState(existing?.position || '')
  const [source, setSource] = useState(existing?.source || 'boss')
  const [templateId, setTemplateId] = useState(existing?.template_id || defaultTemplate?.id || '')
  const [salaryExpectation, setSalaryExpectation] = useState(existing?.salary_expectation || '')
  const [resumeVersion, setResumeVersion] = useState(existing?.resume_version || '')
  const [jdUrl, setJdUrl] = useState(existing?.jd_url || '')
  const [referrer, setReferrer] = useState(existing?.referrer || '')
  const [notes, setNotes] = useState(existing?.notes || '')

  // Quick-add company
  const [newCompanyName, setNewCompanyName] = useState('')
  const [showQuickAdd, setShowQuickAdd] = useState(false)

  const companyOptions = [
    { value: '', label: '选择公司...' },
    ...companies.map((c) => ({ value: c.id, label: c.name })),
    { value: '__new__', label: '+ 快速添加公司' },
  ]

  const templateOptions = [
    { value: '', label: '无模板' },
    ...templates.map((t) => ({ value: t.id, label: t.name + (t.is_default ? ' (默认)' : '') })),
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!companyId || companyId === '__new__') {
      if (!newCompanyName.trim()) {
        toast.error('请选择或创建公司')
        return
      }
      const cid = addCompany({ name: newCompanyName.trim() })
      setCompanyId(cid)
      // Use the new company id for the application
      submitApp(cid)
      return
    }
    submitApp(companyId)
  }

  const submitApp = (cid: string) => {
    if (!position.trim()) {
      toast.error('请输入职位名称')
      return
    }

    const template = templates.find((t) => t.id === templateId)
    const stepResults = template
      ? template.steps.map((s) => ({ step_order: s.order, status: 'pending' as const }))
      : []

    const data = {
      company_id: cid,
      position: position.trim(),
      source: source as ApplicationFormData['source'],
      template_id: templateId || undefined,
      salary_expectation: salaryExpectation || undefined,
      resume_version: resumeVersion || undefined,
      jd_url: jdUrl || undefined,
      referrer: referrer || undefined,
      notes: notes || undefined,
      step_results: stepResults,
    }

    if (isEdit && id) {
      updateApplication(id, data)
      toast.success('投递记录已更新')
      navigate(`/applications/${id}`)
    } else {
      const newId = addApplication(data)
      toast.success('投递记录已创建')
      navigate(`/applications/${newId}`)
    }
  }

  const handleCompanyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value
    if (val === '__new__') {
      setShowQuickAdd(true)
    } else {
      setCompanyId(val)
      setShowQuickAdd(false)
    }
  }

  useEffect(() => {
    if (!templateId && defaultTemplate) {
      setTemplateId(defaultTemplate.id)
    }
  }, [defaultTemplate, templateId])

  return (
    <div className="page-container max-w-2xl">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-ink-500 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-200 mb-3 cursor-pointer">
        <ArrowLeft size={16} /> 返回
      </button>
      <div className="page-header">
        <h1 className="page-title">{isEdit ? '编辑投递' : '添加投递'}</h1>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Company */}
          <div>
            <label className="block text-sm font-medium text-ink-700 dark:text-ink-300 mb-1">公司 *</label>
            <select
              value={companyId}
              onChange={handleCompanyChange}
              className="w-full rounded-lg border border-ink-200 dark:border-ink-600 bg-white dark:bg-ink-900 px-3 py-2 text-sm"
            >
              {companyOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            {showQuickAdd && (
              <div className="mt-2 flex gap-2">
                <Input
                  placeholder="输入公司名称"
                  value={newCompanyName}
                  onChange={(e) => setNewCompanyName(e.target.value)}
                  className="flex-1"
                />
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    if (newCompanyName.trim()) {
                      const cid = addCompany({ name: newCompanyName.trim() })
                      setCompanyId(cid)
                      setShowQuickAdd(false)
                      toast.success(`已添加 ${newCompanyName.trim()}`)
                    }
                  }}
                >
                  <Plus size={14} /> 添加
                </Button>
              </div>
            )}
          </div>

          {/* Position */}
          <Input label="职位 *" value={position} onChange={(e) => setPosition(e.target.value)} placeholder="例如: 前端开发工程师" />

          {/* Source */}
          <Select label="投递渠道" options={SOURCE_OPTIONS} value={source} onChange={(e) => setSource(e.target.value as ApplicationFormData['source'])} />

          {/* Template */}
          <Select label="流程模板" options={templateOptions} value={templateId} onChange={(e) => setTemplateId(e.target.value)} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="期望薪资" value={salaryExpectation} onChange={(e) => setSalaryExpectation(e.target.value)} placeholder="例如: 15k-20k" />
            <Input label="简历版本" value={resumeVersion} onChange={(e) => setResumeVersion(e.target.value)} placeholder="例如: v2" />
          </div>

          <Input label="JD 链接" value={jdUrl} onChange={(e) => setJdUrl(e.target.value)} placeholder="https://..." type="url" />
          <Input label="内推人" value={referrer} onChange={(e) => setReferrer(e.target.value)} placeholder="内推人姓名或联系方式" />

          <div>
            <label className="block text-sm font-medium text-ink-700 dark:text-ink-300 mb-1">备注</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-lg border border-ink-200 dark:border-ink-600 bg-white dark:bg-ink-900 px-3 py-2 text-sm resize-none h-24"
              placeholder="任何想记录的备注信息..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => navigate(-1)}>取消</Button>
            <Button type="submit">{isEdit ? '保存修改' : '创建投递'}</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
