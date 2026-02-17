import { format, parseISO, addHours } from 'date-fns'

export function combineDateTime(dateStr, timeStr) {
  if (!timeStr) return parseISO(dateStr)
  return parseISO(`${dateStr}T${timeStr}:00`)
}

export function formatDisplayDate(dateOrStr) {
  const date = typeof dateOrStr === 'string' ? parseISO(dateOrStr) : dateOrStr
  return format(date, 'MMM d, yyyy')
}

export function formatDisplayDateTime(dateOrStr, timeStr) {
  const date = typeof dateOrStr === 'string' ? parseISO(dateOrStr) : dateOrStr
  if (!timeStr) return format(date, 'MMM d, yyyy')
  const dt = combineDateTime(
    typeof dateOrStr === 'string' ? dateOrStr : format(date, 'yyyy-MM-dd'),
    timeStr,
  )
  return format(dt, 'MMM d, yyyy h:mm a')
}

export function toDateStr(date) {
  return format(date, 'yyyy-MM-dd')
}

export function getTimedEventEnd(start) {
  return addHours(start, 1)
}
