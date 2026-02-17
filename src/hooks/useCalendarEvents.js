import { useMemo } from 'react'
import {
  parseISO,
  format,
  startOfMonth,
  endOfMonth,
  startOfDay,
  endOfDay,
  addHours,
  subMonths,
  addMonths,
} from 'date-fns'
import { useAppContext } from './useAppContext'
import { expandRecurringChore, isChoreComplete } from '../utils/recurrence'
import { combineDateTime } from '../utils/dateHelpers'

export function useCalendarEvents() {
  const { state } = useAppContext()
  const { chores, members, ui } = state
  const calDate = parseISO(ui.calendarDate)

  const windowStart = subMonths(startOfMonth(calDate), 1)
  const windowEnd = addMonths(endOfMonth(calDate), 1)

  return useMemo(() => {
    return chores.flatMap((chore) => {
      const dates = expandRecurringChore(chore, windowStart, windowEnd)
      return dates.map((date) => {
        const dateStr = format(date, 'yyyy-MM-dd')
        const completed = isChoreComplete(chore, dateStr)
        const member = members.find((m) => m.id === chore.assigneeId) || null

        let start, end, allDay
        if (chore.dueTime) {
          start = combineDateTime(dateStr, chore.dueTime)
          end = addHours(start, 1)
          allDay = false
        } else {
          start = startOfDay(date)
          end = endOfDay(date)
          allDay = true
        }

        return {
          id: `${chore.id}-${dateStr}`,
          choreId: chore.id,
          instanceDate: dateStr,
          title: chore.title,
          start,
          end,
          allDay,
          completed,
          priority: chore.priority,
          assignee: member,
          color: member?.color || '#6B7280',
        }
      })
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chores, members, ui.calendarDate])
}
