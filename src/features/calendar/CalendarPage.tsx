import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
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
import { ChevronLeft, ChevronRight, Plus, Video, Phone, MapPin, Calendar } from 'lucide-react'

export default function CalendarPage() {
  const calendarView = useUIStore((s) => s.calendarView)
  const setCalendarView = useUIStore((s) => s.setCalendarView)
  const interviews = useInterviewStore((s) => s.interviews)
  const getApplicationById = useApplicationStore((s) => s.getApplicationById)
  const getCompanyById = useCompanyStore((s) => s.getCompanyById)
  const navigate = useNavigate()

  const [currentDate, setCurrentDate] = useState(new Date())
  const [showMini, setShowMini] = useState(true)

  const today = new Date()

  // Get interviews for visible range
  const visibleInterviews = useMemo(() => {
    const activeInterviews = interviews.filter((i) => i.status !== 'cancelled')
    // For month view, get full grid range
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

  const interviewTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video size={12} />
      case 'phone': return <Phone size={12} />
      case 'onsite': return <MapPin size={12} />
      default: return <Calendar size={12} />
    }
  }

  const typeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
      case 'phone': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
      case 'onsite': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
    }
  }

  const title = calendarView === 'month'
    ? getMonthName(currentDate)
    : calendarView === 'week'
      ? (() => {
          const days = getWeekDays(currentDate)
          return `${formatDate(days[0])} - ${formatDate(days[6])}`
        })()
      : formatDate(currentDate)

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">面试日历</h1>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg bg-gray-100 dark:bg-gray-800 p-1">
            {(['month', 'week', 'day'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setCalendarView(v)}
                className={cn(
                  'px-3 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer',
                  calendarView === v
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400'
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
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigateDate('prev')} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 cursor-pointer">
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h2>
          <button onClick={() => navigateDate('next')} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 cursor-pointer">
            <ChevronRight size={20} />
          </button>
        </div>
        <Button variant="secondary" size="sm" onClick={goToToday}>今天</Button>
      </div>

      {/* Calendar Grid */}
      {calendarView === 'month' && (
        <MonthView
          currentDate={currentDate}
          interviews={visibleInterviews}
          getApplicationById={getApplicationById}
          getCompanyById={getCompanyById}
          onDateClick={(d) => { setCurrentDate(d); setCalendarView('day') }}
          onInterviewClick={(id) => navigate(`/applications/${id}`)}
          typeColor={typeColor}
          interviewTypeIcon={interviewTypeIcon}
          formatTime={formatTime}
        />
      )}

      {calendarView === 'week' && (
        <WeekDayView
          currentDate={currentDate}
          interviews={visibleInterviews}
          getApplicationById={getApplicationById}
          getCompanyById={getCompanyById}
          onInterviewClick={(id) => navigate(`/applications/${id}`)}
          typeColor={typeColor}
          interviewTypeIcon={interviewTypeIcon}
          isWeek
        />
      )}

      {calendarView === 'day' && (
        <WeekDayView
          currentDate={currentDate}
          interviews={visibleInterviews}
          getApplicationById={getApplicationById}
          getCompanyById={getCompanyById}
          onInterviewClick={(id) => navigate(`/applications/${id}`)}
          typeColor={typeColor}
          interviewTypeIcon={interviewTypeIcon}
          isWeek={false}
        />
      )}
    </div>
  )
}

// MonthView Component
function MonthView({
  currentDate, interviews, getApplicationById, getCompanyById,
  onDateClick, onInterviewClick, typeColor, interviewTypeIcon, formatTime,
}: {
  currentDate: Date
  interviews: ReturnType<typeof useInterviewStore.getState>['interviews']
  getApplicationById: ReturnType<typeof useApplicationStore.getState>['getApplicationById']
  getCompanyById: ReturnType<typeof useCompanyStore.getState>['getCompanyById']
  onDateClick: (d: Date) => void
  onInterviewClick: (id: string) => void
  typeColor: (t: string) => string
  interviewTypeIcon: (t: string) => React.ReactNode
  formatTime: (d: Date | string) => string
}) {
  const days = getMonthGridDays(currentDate)
  const weekDays = ['一', '二', '三', '四', '五', '六', '日']

  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-7 border-b border-gray-200 dark:border-gray-700">
        {weekDays.map((d) => (
          <div key={d} className="py-3 text-center text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50">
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
                'min-h-[100px] p-2 border-b border-r border-gray-100 dark:border-gray-800 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors',
                !inMonth && 'bg-gray-50/50 dark:bg-gray-900/30',
                today && 'bg-primary-50/50 dark:bg-primary-900/10'
              )}
            >
              <span className={cn(
                'inline-flex items-center justify-center w-7 h-7 rounded-full text-sm',
                today && 'bg-primary-600 text-white font-bold',
                !today && !inMonth && 'text-gray-300 dark:text-gray-600',
                !today && inMonth && 'text-gray-700 dark:text-gray-300',
              )}>
                {day.getDate()}
              </span>
              <div className="mt-1 space-y-0.5">
                {dayInterviews.slice(0, 3).map((iv) => {
                  const app = getApplicationById(iv.application_id)
                  const company = app ? getCompanyById(app.company_id) : null
                  return (
                    <div
                      key={iv.id}
                      onClick={(e) => { e.stopPropagation(); onInterviewClick(iv.application_id) }}
                      className={cn('text-[11px] px-1.5 py-0.5 rounded truncate flex items-center gap-1', typeColor(iv.type))}
                    >
                      <span className="shrink-0">{interviewTypeIcon(iv.type)}</span>
                      <span className="truncate">{formatTime(iv.scheduled_at)} {company?.name}</span>
                    </div>
                  )
                })}
                {dayInterviews.length > 3 && (
                  <p className="text-[10px] text-gray-400 pl-1">+{dayInterviews.length - 3} 更多</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

// Week/Day View Component
function WeekDayView({
  currentDate, interviews, getApplicationById, getCompanyById,
  onInterviewClick, typeColor, interviewTypeIcon, isWeek,
}: {
  currentDate: Date
  interviews: ReturnType<typeof useInterviewStore.getState>['interviews']
  getApplicationById: ReturnType<typeof useApplicationStore.getState>['getApplicationById']
  getCompanyById: ReturnType<typeof useCompanyStore.getState>['getCompanyById']
  onInterviewClick: (id: string) => void
  typeColor: (t: string) => string
  interviewTypeIcon: (t: string) => React.ReactNode
  isWeek: boolean
}) {
  const days = isWeek ? getWeekDays(currentDate) : [currentDate]
  const hours = Array.from({ length: 16 }, (_, i) => i + 7) // 7:00 - 22:00

  return (
    <Card className="overflow-hidden">
      <div className={cn('grid border-b border-gray-200 dark:border-gray-700', isWeek ? 'grid-cols-[60px_repeat(7,1fr)]' : 'grid-cols-[60px_1fr]')}>
        <div className="py-2 bg-gray-50 dark:bg-gray-800/50" />
        {days.map((day, i) => (
          <div key={i} className={cn('py-3 text-center', isToday(day) && 'bg-primary-50/50 dark:bg-primary-900/10')}>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {['周一', '周二', '周三', '周四', '周五', '周六', '周日'][(day.getDay() + 6) % 7]}
            </p>
            <p className={cn('text-lg font-semibold', isToday(day) ? 'text-primary-600' : 'text-gray-900 dark:text-gray-100')}>
              {day.getDate()}
            </p>
          </div>
        ))}
      </div>
      <div className="overflow-y-auto max-h-[600px]">
        {hours.map((hour) => (
          <div key={hour} className={cn('grid border-b border-gray-50 dark:border-gray-800/30', isWeek ? 'grid-cols-[60px_repeat(7,1fr)]' : 'grid-cols-[60px_1fr]')}>
            <div className="py-2 pr-2 text-right text-[11px] text-gray-400 dark:text-gray-500">
              {`${hour}:00`}
            </div>
            {days.map((day, di) => {
              const hourInterviews = interviews.filter((iv) => {
                const d = parseISO(iv.scheduled_at)
                return isSameDay(d, day) && d.getHours() === hour
              })
              return (
                <div key={di} className="py-1 px-1 min-h-[40px] relative">
                  {hourInterviews.map((iv) => {
                    const app = getApplicationById(iv.application_id)
                    const company = app ? getCompanyById(app.company_id) : null
                    return (
                      <div
                        key={iv.id}
                        onClick={() => onInterviewClick(iv.application_id)}
                        className={cn('text-xs p-1.5 rounded mb-0.5 cursor-pointer hover:opacity-80 transition-opacity', typeColor(iv.type))}
                      >
                        <div className="flex items-center gap-1">
                          {interviewTypeIcon(iv.type)}
                          <span className="font-medium truncate">{company?.name}</span>
                        </div>
                        <p className="truncate text-[10px] opacity-75">{app?.position}</p>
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
