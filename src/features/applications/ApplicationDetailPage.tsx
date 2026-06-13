import { useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { EmptyState } from '@/components/ui/EmptyState'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { StatusBadge } from '@/components/StatusBadge'
import { SourceBadge } from '@/components/SourceBadge'
import { StepProgressBar } from '@/components/StepProgressBar'
import { StatusTimeline } from '@/components/StatusTimeline'
import { useApplicationStore } from '@/stores/applicationStore'
import { useCompanyStore } from '@/stores/companyStore'
import { useTemplateStore } from '@/stores/templateStore'
import { useInterviewStore } from '@/stores/interviewStore'
import { useReviewStore } from '@/stores/reviewStore'
import { STATUS_LABELS, STATUS_COLORS, TERMINATION_REASON_LABELS } from '@/constants/status'
import { INTERVIEW_TYPE_LABELS } from '@/constants/defaults'
import { formatDateTime, formatDate, parseISO } from '@/lib/date'
import { toast } from '@/components/ui/Toast'
import {
  Edit, Trash2, ArrowLeft, Plus, MapPin, Video, Phone, User,
  Clock, Calendar, MessageSquare, CheckCircle, XCircle, ExternalLink
} from 'lucide-react'

export default function ApplicationDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  // Read full lists and filter locally (avoids cross-store selector issues)
  const applications = useApplicationStore((s) => s.applications)
  const app = applications.find((a) => a.id === id)
  const companies = useCompanyStore((s) => s.companies)
  const company = app ? companies.find((c) => c.id === app.company_id) : undefined
  const templates = useTemplateStore((s) => s.templates)
  const template = app?.template_id ? templates.find((t) => t.id === app.template_id) : undefined
  const allInterviews = useInterviewStore((s) => s.interviews)
  const interviews = app ? allInterviews.filter((i) => i.application_id === app.id) : []
  const allReviews = useReviewStore((s) => s.reviews)
  const reviews = app ? allReviews.filter((r) => r.application_id === app.id) : []
  const advanceStep = useApplicationStore((s) => s.advanceStep)
  const updateStatus = useApplicationStore((s) => s.updateStatus)
  const deleteApplication = useApplicationStore((s) => s.deleteApplication)
  const completeInterview = useInterviewStore((s) => s.completeInterview)
  const cancelInterview = useInterviewStore((s) => s.cancelInterview)
  const addInterview = useInterviewStore((s) => s.addInterview)
  const addReview = useReviewStore((s) => s.addReview)
  const deleteReview = useReviewStore((s) => s.deleteReview)

  const [showStepDialog, setShowStepDialog] = useState(false)
  const [selectedStep, setSelectedStep] = useState<number | null>(null)
  const [stepNote, setStepNote] = useState('')
  const [showTerminateDialog, setShowTerminateDialog] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [showInterviewForm, setShowInterviewForm] = useState(false)
  const [reviewContent, setReviewContent] = useState('')
  const [editingInterviewId, setEditingInterviewId] = useState<string | null>(null)

  const closeStepDialog = useCallback(() => setShowStepDialog(false), [])
  const closeTerminateDialog = useCallback(() => setShowTerminateDialog(false), [])
  const closeInterviewForm = useCallback(() => setShowInterviewForm(false), [])
  const closeDeleteDialog = useCallback(() => setShowDeleteDialog(false), [])
  const confirmDelete = useCallback(() => { deleteApplication(app!.id); navigate('/applications') }, [app, deleteApplication, navigate])

  if (!app || !company) {
    return (
      <div className="page-container">
        <EmptyState title="未找到投递记录" description="该记录可能已被删除" action={<Button onClick={() => navigate('/applications')}><ArrowLeft size={16} />返回列表</Button>} />
      </div>
    )
  }

  const steps = template?.steps || []
  const isTerminated = app.current_status === 'terminated'

  const handleAdvanceStep = (stepOrder: number, result: 'passed' | 'failed') => {
    advanceStep(app.id, stepOrder, result, result === 'failed' ? stepNote : undefined)
    if (result === 'passed') {
      toast.success(`${steps[stepOrder]?.name ?? '步骤'} 通过`)
    } else {
      toast.info(`在 ${steps[stepOrder]?.name ?? '步骤'} 被终止`)
    }
    setShowStepDialog(false)
    setStepNote('')
  }

  const handleTerminate = (reason: string) => {
    updateStatus(app.id, 'terminated', undefined, reason as never)
    toast.info('投递已标记为终止')
    setShowTerminateDialog(false)
  }

  const handleAddInterview = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    addInterview({
      application_id: app.id,
      step_order: parseInt(form.get('step_order') as string) || app.current_step_index,
      scheduled_at: new Date(form.get('scheduled_at') as string).toISOString(),
      duration_minutes: parseInt(form.get('duration_minutes') as string) || 60,
      type: ((form.get('type') as string) || 'video') as 'video' | 'phone' | 'onsite',
      location_or_link: form.get('location_or_link') as string || '',
      contact_person: form.get('contact_person') as string || '',
      notes: form.get('notes') as string || '',
      status: 'scheduled',
      reminder_enabled: true,
      reminder_minutes_before: 30,
    })
    toast.success('面试已安排')
    setShowInterviewForm(false)
  }

  const handleAddReview = () => {
    if (!reviewContent.trim()) return
    addReview({
      application_id: app.id,
      type: 'general',
      content: reviewContent.trim(),
    })
    setReviewContent('')
    toast.success('笔记已保存')
  }

  const interviewTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video size={14} />
      case 'phone': return <Phone size={14} />
      case 'onsite': return <MapPin size={14} />
      default: return <Calendar size={14} />
    }
  }

  return (
    <div className="page-container max-w-3xl">
      {/* Header */}
      <div className="mb-6">
        <button onClick={() => navigate('/applications')} className="flex items-center gap-1 text-sm text-ink-500 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-200 mb-3 cursor-pointer">
          <ArrowLeft size={16} /> 返回列表
        </button>
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-ink-900 dark:text-ink-100">{company.name}</h1>
            <p className="text-lg text-ink-600 dark:text-ink-400 mt-1">{app.position}</p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <StatusBadge status={app.current_status} />
              <SourceBadge source={app.source} />
              {app.termination_reason && (
                <Badge color="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                  {TERMINATION_REASON_LABELS[app.termination_reason]}
                </Badge>
              )}
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => navigate(`/applications/${app.id}/edit`)}>
              <Edit size={14} /> 编辑
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowDeleteDialog(true)}>
              <Trash2 size={14} className="text-terra-500 dark:text-terra-400" />
            </Button>
          </div>
        </div>
        {/* Meta info */}
        <div className="flex flex-wrap gap-4 mt-4 text-sm text-ink-500 dark:text-ink-400">
          {app.jd_url && (
            <a href={app.jd_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-accent-500 dark:text-accent-400 hover:text-accent-600 dark:hover:text-accent-300">
              <ExternalLink size={14} /> JD 链接
            </a>
          )}
          {app.salary_expectation && <span>期望: {app.salary_expectation}</span>}
          {app.resume_version && <span>简历: {app.resume_version}</span>}
          {app.referrer && <span>内推人: {app.referrer}</span>}
          <span>投递时间: {formatDate(app.created_at)}</span>
        </div>
      </div>

      {/* Step Progress */}
      {steps.length > 0 && (
        <Card className="p-5 mb-6">
          <h2 className="text-sm font-semibold text-ink-900 dark:text-ink-100 mb-4">流程进度</h2>
          <StepProgressBar
            steps={steps}
            results={app.step_results}
            currentIndex={app.current_step_index}
            terminated={isTerminated}
            terminationIndex={app.termination_step_index}
          />
          {!isTerminated && app.current_status !== 'offer' && app.current_status !== 'accepted' && (
            <div className="flex gap-2 mt-4">
              {app.current_step_index < steps.length && (
                <>
                  <Button
                    size="sm"
                    onClick={() => {
                      setSelectedStep(app.current_step_index)
                      setShowStepDialog(true)
                    }}
                  >
                    <CheckCircle size={14} /> 通过 {steps[app.current_step_index]?.name ?? '当前步骤'}
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      setSelectedStep(app.current_step_index)
                      setShowStepDialog(true)
                    }}
                  >
                    <XCircle size={14} /> 未通过
                  </Button>
                </>
              )}
              <Button variant="ghost" size="sm" onClick={() => setShowTerminateDialog(true)}>
                标记为终止
              </Button>
            </div>
          )}
          {app.current_status === 'offer' && (
            <div className="flex gap-2 mt-4">
              <Button size="sm" onClick={() => updateStatus(app.id, 'accepted', '接受Offer')}>
                <CheckCircle size={14} /> 接受 Offer
              </Button>
              <Button variant="danger" size="sm" onClick={() => setShowTerminateDialog(true)}>
                拒绝/放弃
              </Button>
            </div>
          )}
        </Card>
      )}

      {/* Interviews */}
      <Card className="p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-ink-900 dark:text-ink-100">面试安排</h2>
          <Button variant="outline" size="sm" onClick={() => setShowInterviewForm(true)}>
            <Plus size={14} /> 添加面试
          </Button>
        </div>
        {interviews.length === 0 ? (
          <p className="text-sm text-ink-400 dark:text-ink-500 text-center py-4">暂无面试安排</p>
        ) : (
          <div className="space-y-3">
            {interviews.sort((a, b) => new Date(b.scheduled_at).getTime() - new Date(a.scheduled_at).getTime()).map((i) => (
              <div key={i.id} className="flex items-center justify-between p-3 rounded-lg bg-ink-50 dark:bg-ink-800">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-purple-50 dark:bg-purple-400/10 flex items-center justify-center">
                    {interviewTypeIcon(i.type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-ink-900 dark:text-ink-100">
                        {INTERVIEW_TYPE_LABELS[i.type]}
                      </span>
                      <span className="text-xs px-1.5 py-0.5 rounded bg-ink-200 dark:bg-ink-700 text-ink-600 dark:text-ink-400">
                        {i.status}
                      </span>
                    </div>
                    <p className="text-xs text-ink-500 dark:text-ink-400 mt-0.5">
                      {formatDateTime(i.scheduled_at)}
                      {i.duration_minutes && ` · ${i.duration_minutes}分钟`}
                    </p>
                    {i.location_or_link && (
                      <p className="text-xs text-ink-400 truncate max-w-xs mt-0.5">{i.location_or_link}</p>
                    )}
                  </div>
                </div>
                <div className="flex gap-1">
                  {i.status === 'scheduled' && (
                    <>
                      <Button variant="ghost" size="sm" onClick={() => completeInterview(i.id)}>
                        <CheckCircle size={14} />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => cancelInterview(i.id)}>
                        <XCircle size={14} />
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Reviews */}
      <Card className="p-5 mb-6">
        <h2 className="text-sm font-semibold text-ink-900 dark:text-ink-100 mb-4">复盘笔记</h2>
        <div className="space-y-3 mb-4">
          {reviews.length === 0 && (
            <p className="text-sm text-ink-400 dark:text-ink-500 text-center py-4">暂无笔记</p>
          )}
          {reviews.map((r) => (
            <div key={r.id} className="p-3 rounded-lg bg-ink-50 dark:bg-ink-800 group">
              <div className="flex items-start justify-between">
                <p className="text-sm text-ink-700 dark:text-ink-300 whitespace-pre-wrap flex-1">{r.content}</p>
                <button
                  onClick={() => deleteReview(r.id)}
                  className="ml-2 p-1 rounded text-ink-400 hover:text-terra-500 dark:hover:text-terra-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <Trash2 size={12} />
                </button>
              </div>
              <p className="text-xs text-ink-400 dark:text-ink-500 mt-1">{formatDate(r.created_at)}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <textarea
            value={reviewContent}
            onChange={(e) => setReviewContent(e.target.value)}
            placeholder="写点复盘笔记..."
            className="field resize-none h-20"
          />
          <Button size="sm" onClick={handleAddReview} className="self-end" disabled={!reviewContent.trim()}>
            保存
          </Button>
        </div>
      </Card>

      {/* Status Timeline */}
      <Card className="p-5 mb-6">
        <h2 className="text-sm font-semibold text-ink-900 dark:text-ink-100 mb-4">状态变更历史</h2>
        <StatusTimeline history={app.status_history || []} createdAt={app.created_at} />
      </Card>

      {/* Step Result Dialog */}
      <Modal open={showStepDialog} onClose={closeStepDialog} title={`步骤: ${steps[selectedStep ?? 0]?.name ?? ''}`}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink-700 dark:text-ink-300 mb-1">备注（可选）</label>
            <textarea
              value={stepNote}
              onChange={(e) => setStepNote(e.target.value)}
              className="w-full rounded-lg border border-ink-200 dark:border-ink-600 bg-white dark:bg-ink-900 px-3 py-2 text-sm resize-none h-20"
              placeholder="面试感受、被拒原因..."
            />
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={() => setShowStepDialog(false)}>取消</Button>
            <Button variant="danger" onClick={() => handleAdvanceStep(selectedStep!, 'failed')}>标记失败</Button>
            <Button onClick={() => handleAdvanceStep(selectedStep!, 'passed')}>标记通过</Button>
          </div>
        </div>
      </Modal>

      {/* Terminate Dialog */}
      <Modal open={showTerminateDialog} onClose={closeTerminateDialog} title="终止投递">
        <div className="space-y-3">
          <p className="text-sm text-ink-500 dark:text-ink-400">请选择终止原因：</p>
          <div className="space-y-2">
            <Button variant="secondary" className="w-full" onClick={() => handleTerminate('rejected')}>收到拒信</Button>
            <Button variant="secondary" className="w-full" onClick={() => handleTerminate('ghosted')}>默拒/长期无回复</Button>
            <Button variant="secondary" className="w-full" onClick={() => handleTerminate('self_withdraw')}>主动放弃</Button>
          </div>
        </div>
      </Modal>

      {/* Add Interview Modal */}
      <Modal open={showInterviewForm} onClose={closeInterviewForm} title="添加面试安排">
        <form onSubmit={handleAddInterview} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink-700 dark:text-ink-300 mb-1">面试时间</label>
            <input name="scheduled_at" type="datetime-local" required className="w-full rounded-lg border border-ink-200 dark:border-ink-600 bg-white dark:bg-ink-900 px-3 py-2 text-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-ink-700 dark:text-ink-300 mb-1">类型</label>
              <select name="type" className="w-full rounded-lg border border-ink-200 dark:border-ink-600 bg-white dark:bg-ink-900 px-3 py-2 text-sm">
                <option value="video">视频面试</option>
                <option value="phone">电话面试</option>
                <option value="onsite">现场面试</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink-700 dark:text-ink-300 mb-1">时长（分钟）</label>
              <input name="duration_minutes" type="number" defaultValue={60} className="w-full rounded-lg border border-ink-200 dark:border-ink-600 bg-white dark:bg-ink-900 px-3 py-2 text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink-700 dark:text-ink-300 mb-1">地点/链接</label>
            <input name="location_or_link" className="w-full rounded-lg border border-ink-200 dark:border-ink-600 bg-white dark:bg-ink-900 px-3 py-2 text-sm" placeholder="会议室 / Zoom 链接" />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink-700 dark:text-ink-300 mb-1">联系人</label>
            <input name="contact_person" className="w-full rounded-lg border border-ink-200 dark:border-ink-600 bg-white dark:bg-ink-900 px-3 py-2 text-sm" placeholder="HR / 面试官" />
          </div>
          <div className="flex justify-end gap-3">
            <Button variant="secondary" type="button" onClick={() => setShowInterviewForm(false)}>取消</Button>
            <Button type="submit">添加</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={showDeleteDialog}
        onClose={closeDeleteDialog}
        onConfirm={confirmDelete}
        title="删除投递记录"
        message="确定要删除这条投递记录吗？相关的面试安排和复盘笔记也会被删除。此操作不可撤销。"
      />
    </div>
  )
}
