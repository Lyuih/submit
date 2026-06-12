import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { useCompanyStore } from '@/stores/companyStore'
import { toast } from '@/components/ui/Toast'
import { ArrowLeft } from 'lucide-react'

const INDUSTRY_OPTIONS = [
  { value: '', label: '选择行业...' },
  { value: '互联网', label: '互联网' },
  { value: '金融', label: '金融' },
  { value: '教育', label: '教育' },
  { value: '医疗', label: '医疗' },
  { value: '制造', label: '制造' },
  { value: '零售', label: '零售' },
  { value: '游戏', label: '游戏' },
  { value: 'AI', label: 'AI' },
  { value: '其他', label: '其他' },
]

const SIZE_OPTIONS = [
  { value: '', label: '选择规模...' },
  { value: '1-50人', label: '1-50人' },
  { value: '50-200人', label: '50-200人' },
  { value: '200-1000人', label: '200-1000人' },
  { value: '1000-10000人', label: '1000-10000人' },
  { value: '10000人以上', label: '10000人以上' },
]

export default function CompanyFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEdit = !!id
  const navigate = useNavigate()

  const companies = useCompanyStore((s) => s.companies)
  const existing = id ? companies.find((c) => c.id === id) : undefined
  const addCompany = useCompanyStore((s) => s.addCompany)
  const updateCompany = useCompanyStore((s) => s.updateCompany)

  const [name, setName] = useState(existing?.name || '')
  const [industry, setIndustry] = useState(existing?.industry || '')
  const [size, setSize] = useState(existing?.size || '')
  const [location, setLocation] = useState(existing?.location || '')
  const [notes, setNotes] = useState(existing?.notes || '')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      toast.error('请输入公司名称')
      return
    }

    if (isEdit && id) {
      updateCompany(id, {
        name: name.trim(),
        industry: industry || undefined,
        size: size || undefined,
        location: location || undefined,
        notes: notes || undefined,
      })
      toast.success('公司信息已更新')
      navigate(`/companies/${id}`)
    } else {
      const cid = addCompany({
        name: name.trim(),
        industry: industry || undefined,
        size: size || undefined,
        location: location || undefined,
        notes: notes || undefined,
      })
      toast.success('公司已添加')
      navigate(`/companies/${cid}`)
    }
  }

  return (
    <div className="page-container max-w-2xl">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-ink-500 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-200 mb-3 cursor-pointer">
        <ArrowLeft size={16} /> 返回
      </button>
      <div className="page-header">
        <h1 className="page-title">{isEdit ? '编辑公司' : '添加公司'}</h1>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input label="公司名称 *" value={name} onChange={(e) => setName(e.target.value)} placeholder="例如: 字节跳动" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select label="行业" options={INDUSTRY_OPTIONS} value={industry} onChange={(e) => setIndustry(e.target.value)} />
            <Select label="规模" options={SIZE_OPTIONS} value={size} onChange={(e) => setSize(e.target.value)} />
          </div>

          <Input label="地点" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="例如: 北京" />

          <div>
            <label className="block text-sm font-medium text-ink-700 dark:text-ink-300 mb-1">备注</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-lg border border-ink-200 dark:border-ink-600 bg-white dark:bg-ink-900 px-3 py-2 text-sm resize-none h-24"
              placeholder="关于这家公司的备注..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => navigate(-1)}>取消</Button>
            <Button type="submit">{isEdit ? '保存修改' : '添加公司'}</Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
