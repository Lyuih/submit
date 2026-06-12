import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useUIStore } from '@/stores/uiStore'
import { useInterviewStore } from '@/stores/interviewStore'
import { useApplicationStore } from '@/stores/applicationStore'
import { useCompanyStore } from '@/stores/companyStore'
import { INTERVIEW_TYPE_LABELS } from '@/constants/defaults'
import { cn } from '@/lib/cn'
import {
  formatDate, formatTime, getMonthGridDays, getWeekDays,
  getMonthName, isSameDay, isToday, isSameMonth,
  addMonths, subMonths, addWeeks, subWeeks, addDays, subDays,
  parseISO,
} from '@/lib/date'
import { ChevronLeft, ChevronRight, Plus, Video, Phone, MapPin } from 'lucide-react'

export default function CalendarPage() {
  const calendarView = useUIStore((s) => s.calendarView)
  const setCalendarView = useUIStore((s) => s.setCalendarView)
  const interviews = useInterviewStore((s) => s.interviews)
  const getApplicationById = useApplicationStore((s) => s.getApplicationById)
  const getCompanyById = useCompanyStore((s) => s.getCompanyById)
  const navigate = useNavigate()

  const [currentDate, setCurrentDate] = useState(new Date())

  const visibleInterviews = useMemo(() => {
    const activeInterviews = interviews.filter((i) => i.status !== 'cancelled')
    let start: Date, end: Date
    if (calendarView === 'month') {
      const days = getMonthGridDays(currentDate)
      start = days[0]
      end = days[days.length - 1]
      end.setHours(23, 59, 59, 999)
    } else if (calendarView === 'week') {
      const days = getWeekDays(currentDate)
      start = days[0]
      end = days[days.length - 1]
      end.setHours(23, 59, 59, 999)
    } else {
      start = new Date(currentDate)
      start.setHours(0, 0, 0, 0)
      end = new Date(currentDate)
      end.setHours(23, 59, 59, 999)
    }
    return activeInterviews.filter((i) => {
      const d = parseISO(i.scheduled_at)
      return d >= start && d <= end
    })
  }, [interviews, currentDate, calendarView])

  const navigateDate = (dir: 'prev' | 'next') => {
    const fn = dir === 'prev'
      ? calendarView === 'month' ? subMonths : calendarView === 'week' ? subWeeks : subDays
      : calendarView === 'month' ? addMonths : calendarView === 'week' ? addWeeks : addDays
    setCurrentDate(fn(currentDate, 1))
  }

  const goToToday = () => setCurrentDate(new Date())

  const typeIconMap = (type: string) => {
    switch (type) {
      case 'video': return <Video size={11} />
      case 'phone': return <Phone size={11} />
      case 'onsite': return <MapPin size={11} />
      default: return null
    }
  }

  const typeStyle = (type: string) => {
    switch (type) {
      case 'video': return 'bg-sage-50 text-sage-600 border-sage-200 dark:bg-sage-400/15 dark:text-sage-400 dark:border-sage-400/20'
      case 'phone': return 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-400/15 dark:text-blue-400 dark:border-blue-400/20'
      case 'onsite': return 'bg-purple-50 text-purple-600 border-purple-200 dark:bg-purple-400/15 dark:text-purple-400 dark:border-purple-400/20'
      default: return 'bg-ink-50 text-ink-600 border-ink-200 dark:bg-ink-400/10 dark:text-ink-400 dark:border-ink-400/20'
    }
  }

  const title = calendarView === 'month'
    ? getMonthName(currentDate)
    : calendarView === 'week'
      ? (() => {
          const days = getWeekDays(currentDate)
          return `${formatDate(days[0])} — ${formatDate(days[6])}`
        })()
      : formatDate(currentDate)

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">面试日历</h1>
        <div className="flex items-center gap-3">
          <div className="flex rounded-xl bg-ink-100 dark:bg-ink-800/80 border border-black/[0.04] dark:border-white/[0.04] p-1">
            {(['month', 'week', 'day'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setCalendarView(v)}
                className={cn(
                  'px-4 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 cursor-pointer',
                  calendarView === v
                    ? 'bg-white dark:bg-ink-700 text-ink-900 dark:text-ink-100 shadow-sm'
                    : 'text-ink-500 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-200'
                )}
              >
                {v === 'month' ? '月' : v === 'week' ? '周' : '日'}
              </button>
            ))}
          </div>
          <Button size="sm" onClick={() => navigate('/applications/new')}>
            <Plus size={14} /> 新投递
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigateDate('prev')}
            className="p-2 rounded-xl hover:bg-ink-100 dark:hover:bg-ink-700/50 text-ink-500 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-200 transition-all cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            {title}
          </h2>
          <button
            onClick={() => navigateDate('next')}
            className="p-2 rounded-xl hover:bg-ink-100 dark:hover:bg-ink-700/50 text-ink-500 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-200 transition-all cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <Button variant="secondary" size="sm" onClick={goToToday}>今天</Button>
      </div>

      {calendarView === 'month' && (
        <MonthViewComponent
          currentDate={currentDate}
          interviews={visibleInterviews}
          getApplicationById={getApplicationById}
          getCompanyById={getCompanyById}
          onDateClick={(d) => { setCurrentDate(d); setCalendarView('day') }}
          onInterviewClick={(id) => navigate(`/applications/${id}`)}
          typeStyle={typeStyle}
          typeIconMap={typeIconMap}
          formatTime={formatTime}
        />
      )}

      {(calendarView === 'week' || calendarView === 'day') && (
        <TimeGridView
          currentDate={currentDate}
          interviews={visibleInterviews}
          getApplicationById={getApplicationById}
          getCompanyById={getCompanyById}
          onInterviewClick={(id) => navigate(`/applications/${id}`)}
          typeStyle={typeStyle}
          typeIconMap={typeIconMap}
          isWeek={calendarView === 'week'}
        />
      )}
    </div>
  )
}

function MonthViewComponent({
  currentDate, interviews, getApplicationById, getCompanyById,
  onDateClick, onInterviewClick, typeStyle, typeIconMap, formatTime,
}: {
  currentDate: Date
  interviews: ReturnType<typeof useInterviewStore.getState>['interviews']
  getApplicationById: (id: string) => ReturnType<typeof useApplicationStore.getState>['applications'][0] | undefined
  getCompanyById: (id: string) => ReturnType<typeof useCompanyStore.getState>['companies'][0] | undefined
  onDateClick: (d: Date) => void
  onInterviewClick: (id: string) => void
  typeStyle: (t: string) => string
  typeIconMap: (t: string) => React.ReactNode
  formatTime: (d: Date | string) => string
}) {
  const days = getMonthGridDays(currentDate)
  const weekDays = ['一', '二', '三', '四', '五', '六', '日']

  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-7">
        {weekDays.map((d) => (
          <div
            key={d}
            className="py-3.5 text-center text-[11px] font-bold uppercase tracking-widest text-ink-400 dark:text-ink-500 bg-ink-50 dark:bg-ink-800/30 border-b border-black/[0.03] dark:border-white/[0.03]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((day, i) => {
          const dayInterviews = interviews.filter((iv) => isSameDay(parseISO(iv.scheduled_at), day))
          const inMonth = isSameMonth(day, currentDate)
          const today = isToday(day)

          return (
            <div
              key={i}
              onClick={() => onDateClick(day)}
              className={cn(
                'min-h-[108px] p-2.5 border-b border-r border-black/[0.02] dark:border-white/[0.02] cursor-pointer transition-colors duration-150',
                'hover:bg-ink-50 dark:hover:bg-ink-700/20',
                !inMonth && 'opacity-25',
                today && 'bg-accent-50 dark:bg-accent-500/5 ring-1 ring-accent-300 dark:ring-accent-500/10 ring-inset'
              )}
            >
              <span className={cn(
                'inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-semibold mb-1.5',
                today && 'bg-accent-500 text-white shadow-md shadow-accent-500/20',
                !today && inMonth && 'text-ink-700 dark:text-ink-300',
                !today && !inMonth && 'text-ink-300 dark:text-ink-600',
              )}
                style={{ fontFamily: today ? 'var(--font-body)' : 'var(--font-mono)' }}
              >
                {day.getDate()}
              </span>
              <div className="space-y-1">
                {dayInterviews.slice(0, 3).map((iv) => {
                  const app = getApplicationById(iv.application_id)
                  const company = app ? getCompanyById(app.company_id) : null
                  return (
                    <div
                      key={iv.id}
                      onClick={(e) => { e.stopPropagation(); onInterviewClick(iv.application_id) }}
                      className={cn(
                        'text-[10px] px-1.5 py-0.5 rounded-md truncate flex items-center gap-1 border',
                        typeStyle(iv.type),
                        'hover:brightness-110 transition-all'
                      )}
                    >
                      <span className="shrink-0">{typeIconMap(iv.type)}</span>
                      <span className="truncate opacity-90">{formatTime(iv.scheduled_at)} {company?.name}</span>
                    </div>
                  )
                })}
                {dayInterviews.length > 3 && (
                  <p className="text-[10px] text-ink-400 dark:text-ink-500 pl-1 font-medium">
                    +{dayInterviews.length - 3} 更多
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

function TimeGridView({
  currentDate, interviews, getApplicationById, getCompanyById,
  onInterviewClick, typeStyle, typeIconMap, isWeek,
}: {
  currentDate: Date
  interviews: ReturnType<typeof useInterviewStore.getState>['interviews']
  getApplicationById: (id: string) => ReturnType<typeof useApplicationStore.getState>['applications'][0] | undefined
  getCompanyById: (id: string) => ReturnType<typeof useCompanyStore.getState>['companies'][0] | undefined
  onInterviewClick: (id: string) => void
  typeStyle: (t: string) => string
  typeIconMap: (t: string) => React.ReactNode
  isWeek: boolean
}) {
  const days = isWeek ? getWeekDays(currentDate) : [currentDate]
  const hours = Array.from({ length: 14 }, (_, i) => i + 8)
  const dayLabels = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

  return (
    <Card className="overflow-hidden">
      <div className={cn(
        'grid border-b border-black/[0.03] dark:border-white/[0.03] bg-ink-50 dark:bg-ink-800/20',
        isWeek ? 'grid-cols-[56px_repeat(7,1fr)]' : 'grid-cols-[56px_1fr]'
      )}>
        <div className="py-2" />
        {days.map((day, i) => (
          <div key={i} className={cn('py-3 text-center', isToday(day) && 'bg-accent-50 dark:bg-accent-500/5')}>
            <p className="text-[10px] text-ink-400 dark:text-ink-500 uppercase tracking-wider font-medium">
              {dayLabels[(day.getDay() + 6) % 7]}
            </p>
            <p className={cn(
              'text-lg font-bold mt-0.5',
              isToday(day) ? 'text-accent-500 dark:text-accent-400' : 'text-ink-800 dark:text-ink-200'
            )} style={{ fontFamily: 'var(--font-mono)' }}>
              {day.getDate()}
            </p>
          </div>
        ))}
      </div>
      <div className="overflow-y-auto max-h-[600px]">
        {hours.map((hour) => (
          <div key={hour} className={cn(
            'grid border-b border-black/[0.015] dark:border-white/[0.015]',
            isWeek ? 'grid-cols-[56px_repeat(7,1fr)]' : 'grid-cols-[56px_1fr]'
          )}>
            <div className="py-2.5 pr-3 text-right text-[10px] text-ink-400 dark:text-ink-500 font-medium">
              {`${hour}:00`}
            </div>
            {days.map((day, di) => {
              const hourInterviews = interviews.filter((iv) => {
                const d = parseISO(iv.scheduled_at)
                return isSameDay(d, day) && d.getHours() === hour
              })
              return (
                <div key={di} className="py-1 px-1 min-h-[44px]">
                  {hourInterviews.map((iv) => {
                    const app = getApplicationById(iv.application_id)
                    const company = app ? getCompanyById(app.company_id) : null
                    return (
                      <div
                        key={iv.id}
                        onClick={() => onInterviewClick(iv.application_id)}
                        className={cn(
                          'text-[11px] p-2 rounded-lg mb-0.5 cursor-pointer border transition-all duration-150',
                          'hover:brightness-110 hover:scale-[1.02]',
                          typeStyle(iv.type)
                        )}
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="shrink-0">{typeIconMap(iv.type)}</span>
                          <span className="font-semibold truncate">{company?.name}</span>
                        </div>
                        <p className="truncate opacity-75 mt-0.5 text-[10px]">{app?.position}</p>
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </Card>
  )
}
