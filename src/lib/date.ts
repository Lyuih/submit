import {
  format,
  formatDistanceToNow,
  isSameDay,
  isToday,
  isSameMonth,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  addDays,
  subDays,
  getHours,
  getMinutes,
  differenceInMinutes,
  differenceInDays,
  isAfter,
  isBefore,
  parseISO,
} from 'date-fns'
import { zhCN } from 'date-fns/locale'

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, 'yyyy年M月d日', { locale: zhCN })
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, 'yyyy年M月d日 HH:mm', { locale: zhCN })
}

export function formatTime(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, 'HH:mm')
}

export function formatShortDate(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, 'M/d', { locale: zhCN })
}

export function formatWeekday(date: Date): string {
  return format(date, 'EEEE', { locale: zhCN })
}

export function formatRelative(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  return formatDistanceToNow(d, { addSuffix: true, locale: zhCN })
}

export function getMonthGridDays(date: Date): Date[] {
  const monthStart = startOfMonth(date)
  const monthEnd = endOfMonth(date)
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 })
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 })
  return eachDayOfInterval({ start: gridStart, end: gridEnd })
}

export function getWeekDays(date: Date): Date[] {
  const weekStart = startOfWeek(date, { weekStartsOn: 1 })
  const weekEnd = endOfWeek(date, { weekStartsOn: 1 })
  return eachDayOfInterval({ start: weekStart, end: weekEnd })
}

export function getMonthName(date: Date): string {
  return format(date, 'yyyy年 M月', { locale: zhCN })
}

export function diffInMinutes(start: Date | string, end: Date | string): number {
  const s = typeof start === 'string' ? parseISO(start) : start
  const e = typeof end === 'string' ? parseISO(end) : end
  return differenceInMinutes(e, s)
}

export function toISOString(date: Date): string {
  return date.toISOString()
}

export { isSameDay, isToday, isSameMonth, isAfter, isBefore, parseISO, addMonths, subMonths, addWeeks, subWeeks, addDays, subDays, differenceInMinutes, differenceInDays, getHours, getMinutes }
