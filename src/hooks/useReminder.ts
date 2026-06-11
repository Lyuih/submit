import { useEffect, useRef } from 'react'
import { useNotification } from './useNotification'
import { useInterviewStore } from '@/stores/interviewStore'
import { useApplicationStore } from '@/stores/applicationStore'
import { useCompanyStore } from '@/stores/companyStore'
import { formatDateTime, parseISO } from '@/lib/date'

export function useReminder() {
  const { permission, requestPermission, sendNotification } = useNotification()
  const interviews = useInterviewStore((s) => s.interviews)
  const firedRef = useRef<Set<string>>(new Set())

  useEffect(() => {
    if (permission !== 'granted') {
      // Auto-request on mount
      requestPermission()
      return
    }

    const check = () => {
      const now = new Date()
      interviews
        .filter((i) => i.status === 'scheduled' && i.reminder_enabled)
        .forEach((i) => {
          const interviewTime = parseISO(i.scheduled_at)
          const reminderTime = new Date(
            interviewTime.getTime() - i.reminder_minutes_before * 60 * 1000
          )
          const diffMs = Math.abs(now.getTime() - reminderTime.getTime())

          const fireKey = `${i.id}-${i.reminder_minutes_before}`
          if (diffMs < 60_000 && !firedRef.current.has(fireKey)) {
            firedRef.current.add(fireKey)
            const app = useApplicationStore.getState().getApplicationById(i.application_id)
            const company = app ? useCompanyStore.getState().getCompanyById(app.company_id) : null
            sendNotification(`面试提醒 — ${company?.name ?? '未知公司'}`, {
              body: `职位: ${app?.position ?? '未知'}\n时间: ${formatDateTime(i.scheduled_at)}${i.location_or_link ? `\n${i.type === 'video' ? '链接' : '地点'}: ${i.location_or_link}` : ''}`,
              requireInteraction: true,
            })
          }
        })
    }

    // Reset fired set if interviews change
    const activeIds = new Set(interviews.filter(i => i.status === 'scheduled').map(i => i.id))
    firedRef.current.forEach(key => {
      const prefix = key.split('-')[0]
      if (!activeIds.has(prefix)) firedRef.current.delete(key)
    })

    check()
    const interval = setInterval(check, 60_000)
    return () => clearInterval(interval)
  }, [interviews, permission, requestPermission, sendNotification])
}
