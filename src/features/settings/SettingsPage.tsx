import { useState, useCallback } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { Modal } from '@/components/ui/Modal'
import { useTemplateStore } from '@/stores/templateStore'
import { useCompanyStore } from '@/stores/companyStore'
import { useApplicationStore } from '@/stores/applicationStore'
import { useInterviewStore } from '@/stores/interviewStore'
import { useReviewStore } from '@/stores/reviewStore'
import { useNotification } from '@/hooks/useNotification'
import { downloadJSON, readJSONFile, getStorageSize } from '@/lib/storage'
import { toast } from '@/components/ui/Toast'
import { STEP_TYPE_LABELS } from '@/constants/status'
import type { ProcessTemplate, ProcessStep } from '@/types/template'
import type { StepType } from '@/types/common'
import { Plus, Trash2, Edit, Check, Star, Download, Upload, Bell, BellOff, GripVertical, X } from 'lucide-react'
import { cn } from '@/lib/cn'

export default function SettingsPage() {
  const templates = useTemplateStore((s) => s.templates)
  const addTemplate = useTemplateStore((s) => s.addTemplate)
  const updateTemplate = useTemplateStore((s) => s.updateTemplate)
  const deleteTemplate = useTemplateStore((s) => s.deleteTemplate)
  const setDefaultTemplate = useTemplateStore((s) => s.setDefaultTemplate)

  const [editingTemplate, setEditingTemplate] = useState<ProcessTemplate | null>(null)
  const [templateName, setTemplateName] = useState('')
  const [templateSteps, setTemplateSteps] = useState<ProcessStep[]>([])
  const [showTemplateModal, setShowTemplateModal] = useState(false)
  const [showClearDialog, setShowClearDialog] = useState(false)
  const [deleteTemplateId, setDeleteTemplateId] = useState<string | null>(null)

  const { permission, requestPermission } = useNotification()
  const [storageSize, setStorageSize] = useState(getStorageSize())

  const openNewTemplate = () => {
    setEditingTemplate(null)
    setTemplateName('')
    setTemplateSteps([{ order: 0, name: '', type: 'screening' }])
    setShowTemplateModal(true)
  }

  const openEditTemplate = (t: ProcessTemplate) => {
    setEditingTemplate(t)
    setTemplateName(t.name)
    setTemplateSteps([...t.steps])
    setShowTemplateModal(true)
  }

  const addStep = () => {
    setTemplateSteps([...templateSteps, { order: templateSteps.length, name: '', type: 'interview' }])
  }

  const removeStep = (index: number) => {
    const updated = templateSteps.filter((_, i) => i !== index).map((s, i) => ({ ...s, order: i }))
    setTemplateSteps(updated)
  }

  const updateStep = (index: number, field: string, value: string) => {
    setTemplateSteps(templateSteps.map((s, i) => i === index ? { ...s, [field]: value } : s))
  }

  const handleSaveTemplate = () => {
    if (!templateName.trim()) {
      toast.error('请输入模板名称')
      return
    }
    const valid = templateSteps.filter((s) => s.name.trim())
    if (valid.length === 0) {
      toast.error('至少需要一个步骤')
      return
    }
    if (editingTemplate) {
      updateTemplate(editingTemplate.id, { name: templateName.trim(), steps: valid.map((s, i) => ({ ...s, order: i })) })
      toast.success('模板已更新')
    } else {
      addTemplate({ name: templateName.trim(), steps: valid.map((s, i) => ({ ...s, order: i })), is_default: false })
      toast.success('模板已创建')
    }
    setShowTemplateModal(false)
  }

  const handleExport = () => {
    const data = {
      companies: useCompanyStore.getState().companies,
      applications: useApplicationStore.getState().applications,
      interviews: useInterviewStore.getState().interviews,
      reviews: useReviewStore.getState().reviews,
      templates: useTemplateStore.getState().templates,
      exportedAt: new Date().toISOString(),
    }
    downloadJSON(data, `submit-backup-${new Date().toISOString().slice(0, 10)}.json`)
    toast.success('数据已导出')
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const data = await readJSONFile<Record<string, unknown[]>>(file)
      if (data.companies) useCompanyStore.setState({ companies: data.companies as never[] })
      if (data.applications) useApplicationStore.setState({ applications: data.applications as never[] })
      if (data.interviews) useInterviewStore.setState({ interviews: data.interviews as never[] })
      if (data.reviews) useReviewStore.setState({ reviews: data.reviews as never[] })
      if (data.templates) useTemplateStore.setState({ templates: data.templates as never[] })
      toast.success('数据已导入')
      setStorageSize(getStorageSize())
    } catch {
      toast.error('导入失败，请检查文件格式')
    }
    e.target.value = ''
  }

  const handleClearAll = () => {
    useCompanyStore.setState({ companies: [] })
    useApplicationStore.setState({ applications: [] })
    useInterviewStore.setState({ interviews: [] })
    useReviewStore.setState({ reviews: [] })
    useTemplateStore.setState({ templates: [], initialized: false })
    toast.success('所有数据已清除')
    setStorageSize(getStorageSize())
  }

  const stepTypeOptions = Object.entries(STEP_TYPE_LABELS).map(([k, v]) => ({ value: k, label: v }))

  return (
    <div className="page-container max-w-3xl">
      <div className="page-header">
        <h1 className="page-title">设置</h1>
      </div>

      {/* Process Templates */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-ink-900 dark:text-ink-100">流程模板</h2>
          <Button size="sm" onClick={openNewTemplate}>
            <Plus size={14} /> 新建模板
          </Button>
        </div>
        <p className="text-sm text-ink-500 dark:text-ink-400 mb-4">自定义招聘流程步骤，创建投递时可选择不同的模板。</p>
        {templates.length === 0 ? (
          <EmptyState title="暂无自定义模板" description="系统已预置默认模板" />
        ) : (
          <div className="space-y-2">
            {templates.map((t) => (
              <div key={t.id} className="flex items-center justify-between p-3 rounded-lg bg-ink-50 dark:bg-ink-800">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-ink-900 dark:text-ink-100">{t.name}</span>
                  {t.is_default && <Badge color="bg-accent-50 text-accent-600 dark:bg-accent-500/10 dark:text-accent-400"><Star size={10} className="mr-0.5 inline" />默认</Badge>}
                  <span className="text-xs text-ink-400">{t.steps.length} 步</span>
                </div>
                <div className="flex gap-1">
                  {!t.is_default && (
                    <Button variant="ghost" size="sm" onClick={() => setDefaultTemplate(t.id)}>
                      <Star size={14} />
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" onClick={() => openEditTemplate(t)}>
                    <Edit size={14} />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setDeleteTemplateId(t.id)}>
                    <Trash2 size={14} className="text-terra-500" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Notifications */}
      <Card className="p-6 mb-6">
        <h2 className="text-base font-semibold text-ink-900 dark:text-ink-100 mb-4">通知提醒</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-ink-700 dark:text-ink-300">浏览器通知</p>
            <p className="text-xs text-ink-500 dark:text-ink-400 mt-1">
              {permission === 'granted' ? '已启用，面试前会收到提醒' :
               permission === 'denied' ? '已拒绝，请在浏览器设置中开启' :
               '点击按钮开启通知权限'}
            </p>
          </div>
          {permission === 'granted' ? (
            <Badge color="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
              <Bell size={12} className="mr-1" /> 已开启
            </Badge>
          ) : (
            <Button variant="outline" size="sm" onClick={requestPermission}>
              <BellOff size={14} className="mr-1" /> 开启通知
            </Button>
          )}
        </div>
      </Card>

      {/* Data Management */}
      <Card className="p-6 mb-6">
        <h2 className="text-base font-semibold text-ink-900 dark:text-ink-100 mb-4">数据管理</h2>
        <p className="text-sm text-ink-500 dark:text-ink-400 mb-4">
          当前存储用量: {storageSize}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={handleExport}>
            <Download size={14} /> 导出数据 (JSON)
          </Button>
          <label>
            <Button variant="secondary" as-child>
              <span><Upload size={14} /> 导入数据</span>
            </Button>
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>
          <Button variant="danger" onClick={() => setShowClearDialog(true)}>
            <Trash2 size={14} /> 清除所有数据
          </Button>
        </div>
      </Card>

      {/* Clear All Data Dialog */}
      <ConfirmDialog
        open={showClearDialog}
        onClose={() => setShowClearDialog(false)}
        onConfirm={handleClearAll}
        title="清除所有数据"
        message="这将永久删除所有公司、投递记录、面试安排、复盘笔记和流程模板。此操作不可撤销，建议先导出数据备份。"
        confirmText="确认清除"
      />

      {/* Delete Template Dialog */}
      <ConfirmDialog
        open={!!deleteTemplateId}
        onClose={() => setDeleteTemplateId(null)}
        onConfirm={() => {
          if (deleteTemplateId) {
            deleteTemplate(deleteTemplateId)
            setDeleteTemplateId(null)
            toast.success('模板已删除')
          }
        }}
        title="删除模板"
        message="确定要删除这个流程模板吗？使用该模板的已有投递记录不受影响。"
        confirmText="删除"
      />

      {/* Template Editor Modal */}
      <Modal open={showTemplateModal} onClose={() => setShowTemplateModal(false)} title={editingTemplate ? '编辑模板' : '新建模板'} size="lg">
        <div className="space-y-4">
          <Input
            label="模板名称"
            value={templateName}
            onChange={(e) => setTemplateName(e.target.value)}
            placeholder="例如: 大厂标准流程"
          />
          <div>
            <label className="block text-sm font-medium text-ink-700 dark:text-ink-300 mb-2">流程步骤</label>
            <div className="space-y-2">
              {templateSteps.map((step, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-xs text-ink-400 w-6 text-right">{i + 1}.</span>
                  <Input
                    value={step.name}
                    onChange={(e) => updateStep(i, 'name', e.target.value)}
                    placeholder="步骤名称"
                    className="flex-1"
                  />
                  <select
                    value={step.type}
                    onChange={(e) => updateStep(i, 'type', e.target.value)}
                    className="w-24 rounded-lg border border-ink-200 dark:border-ink-600 bg-white dark:bg-ink-900 px-2 py-2 text-xs"
                  >
                    {stepTypeOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <button onClick={() => removeStep(i)} className="p-1.5 text-ink-400 hover:text-red-500 cursor-pointer">
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
            <Button variant="ghost" size="sm" onClick={addStep} className="mt-2">
              <Plus size={14} /> 添加步骤
            </Button>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={() => setShowTemplateModal(false)}>取消</Button>
            <Button onClick={handleSaveTemplate}>保存模板</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
