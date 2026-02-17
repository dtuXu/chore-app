import {
  parseISO,
  addDays,
  addWeeks,
  addMonths,
  startOfWeek,
  startOfMonth,
  isBefore,
  isAfter,
  setDay,
  setDate,
  getDate,
  getDaysInMonth,
  isEqual,
} from 'date-fns'

/**
 * Expand a chore's recurrence into concrete Date instances within [windowStart, windowEnd].
 * Returns an array of Date objects (midnight local time for each occurrence).
 */
export function expandRecurringChore(chore, windowStart, windowEnd) {
  const { dueDate, recurrence } = chore
  const choreDueDate = parseISO(dueDate)
  const recEnd = recurrence.endDate ? parseISO(recurrence.endDate) : null

  // Clamp the effective end to the earlier of windowEnd and recurrence.endDate
  const effectiveEnd = recEnd && isBefore(recEnd, windowEnd) ? recEnd : windowEnd

  const dates = []

  if (recurrence.type === 'none') {
    if (
      !isBefore(choreDueDate, windowStart) &&
      !isAfter(choreDueDate, effectiveEnd)
    ) {
      dates.push(choreDueDate)
    }
    return dates
  }

  if (recurrence.type === 'daily') {
    const interval = Math.max(1, recurrence.interval || 1)
    let cursor = choreDueDate

    // Advance cursor to first occurrence >= windowStart
    if (isBefore(cursor, windowStart)) {
      const daysDiff = Math.ceil(
        (windowStart.getTime() - cursor.getTime()) / (1000 * 60 * 60 * 24),
      )
      const k = Math.ceil(daysDiff / interval)
      cursor = addDays(choreDueDate, k * interval)
    }

    while (!isAfter(cursor, effectiveEnd)) {
      dates.push(cursor)
      cursor = addDays(cursor, interval)
    }
    return dates
  }

  if (recurrence.type === 'weekly') {
    const daysOfWeek = recurrence.daysOfWeek || []
    if (daysOfWeek.length === 0) return []

    const interval = Math.max(1, recurrence.interval || 1)
    const dueWeekStart = startOfWeek(choreDueDate, { weekStartsOn: 0 })
    const windowWeekStart = startOfWeek(windowStart, { weekStartsOn: 0 })

    let cursor = dueWeekStart

    // Advance to first relevant week
    if (isBefore(cursor, windowWeekStart)) {
      while (isBefore(cursor, windowWeekStart)) {
        cursor = addWeeks(cursor, interval)
      }
    }

    while (!isAfter(cursor, effectiveEnd)) {
      for (const dayNum of daysOfWeek) {
        const candidate = setDay(cursor, dayNum, { weekStartsOn: 0 })
        if (
          !isBefore(candidate, choreDueDate) &&
          !isAfter(candidate, effectiveEnd) &&
          !isBefore(candidate, windowStart)
        ) {
          dates.push(candidate)
        }
      }
      cursor = addWeeks(cursor, interval)
    }
    return dates
  }

  if (recurrence.type === 'monthly') {
    const interval = Math.max(1, recurrence.interval || 1)
    const dayOfMonth = getDate(choreDueDate)
    const dueMonthStart = startOfMonth(choreDueDate)
    const windowMonthStart = startOfMonth(windowStart)

    let cursor = dueMonthStart

    // Advance to first relevant month
    if (isBefore(cursor, windowMonthStart)) {
      while (isBefore(cursor, windowMonthStart)) {
        cursor = addMonths(cursor, interval)
      }
    }

    while (!isAfter(cursor, effectiveEnd)) {
      const daysInMo = getDaysInMonth(cursor)
      const targetDay = Math.min(dayOfMonth, daysInMo)
      const candidate = setDate(cursor, targetDay)

      if (
        !isBefore(candidate, choreDueDate) &&
        !isAfter(candidate, effectiveEnd) &&
        !isBefore(candidate, windowStart)
      ) {
        dates.push(candidate)
      }
      cursor = addMonths(cursor, interval)
    }
    return dates
  }

  return dates
}

/**
 * Check if a chore instance on a specific date string has been completed.
 */
export function isChoreComplete(chore, dateStr) {
  return chore.completions.some((c) => c.date === dateStr)
}
