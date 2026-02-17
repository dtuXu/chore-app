import { useMemo } from 'react'
import { format, parseISO, startOfDay, endOfDay, subMonths, addMonths, startOfMonth, endOfMonth } from 'date-fns'
import { useAppContext } from '../../hooks/useAppContext'
import { useChores } from '../../hooks/useChores'
import { expandRecurringChore } from '../../utils/recurrence'
import { ChoreCard } from './ChoreCard'
import { Button } from '../ui/Button'

export function ChoreList() {
  const { state } = useAppContext()
  const { chores, openChoreForm } = useChores()

  const calDate = parseISO(state.ui.calendarDate)
  const windowStart = subMonths(startOfMonth(calDate), 1)
  const windowEnd = addMonths(endOfMonth(calDate), 1)

  const grouped = useMemo(() => {
    const map = new Map()

    chores.forEach((chore) => {
      const dates = expandRecurringChore(chore, windowStart, windowEnd)
      dates.forEach((date) => {
        const dateStr = format(date, 'yyyy-MM-dd')
        if (!map.has(dateStr)) map.set(dateStr, [])
        map.get(dateStr).push({ chore, instanceDate: dateStr })
      })
    })

    // Sort by date
    return [...map.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([dateStr, items]) => ({ dateStr, items }))
  }, [chores, state.ui.calendarDate])

  if (chores.length === 0) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <h3 className="text-gray-900 font-semibold mb-1">No chores yet</h3>
          <p className="text-gray-500 text-sm mb-4">Add your first chore to get started.</p>
          <Button onClick={() => openChoreForm()}>Add Chore</Button>
        </div>
      </div>
    )
  }

  if (grouped.length === 0) {
    return (
      <div className="h-full flex items-center justify-center p-8 text-center">
        <p className="text-gray-400 text-sm">No chores in this time window.</p>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-4">
      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        {grouped.map(({ dateStr, items }) => {
          const date = parseISO(dateStr)
          const today = format(new Date(), 'yyyy-MM-dd')
          const isToday = dateStr === today
          const isPast = dateStr < today

          return (
            <section key={dateStr}>
              <div className="flex items-center gap-2 mb-2 sticky top-0 bg-gray-50 py-1 z-10">
                <div
                  className={[
                    'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold',
                    isToday
                      ? 'bg-blue-600 text-white'
                      : isPast
                        ? 'bg-gray-200 text-gray-500'
                        : 'bg-gray-100 text-gray-600',
                  ].join(' ')}
                >
                  {isToday ? 'Today' : format(date, 'EEEE')}
                  <span className={isToday ? 'opacity-80' : ''}>
                    {format(date, 'MMM d')}
                  </span>
                </div>
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-xs text-gray-400">{items.length} chore{items.length !== 1 ? 's' : ''}</span>
              </div>

              <div className="flex flex-col gap-2">
                {items.map(({ chore, instanceDate }) => (
                  <ChoreCard
                    key={`${chore.id}-${instanceDate}`}
                    chore={chore}
                    instanceDate={instanceDate}
                  />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
