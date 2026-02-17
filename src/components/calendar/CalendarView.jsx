import 'react-big-calendar/lib/css/react-big-calendar.css'
import { useMemo } from 'react'
import { Calendar, dateFnsLocalizer } from 'react-big-calendar'
import { format, parse, startOfWeek, getDay } from 'date-fns'
import { enUS } from 'date-fns/locale'
import { parseISO } from 'date-fns'
import { useChores } from '../../hooks/useChores'
import { useCalendarEvents } from '../../hooks/useCalendarEvents'
import { CalendarToolbar } from './CalendarToolbar'
import { ChoreEvent } from './ChoreEvent'
import { toDateStr } from '../../utils/dateHelpers'

const locales = { 'en-US': enUS }

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: (date) => startOfWeek(date, { weekStartsOn: 0 }),
  getDay,
  locales,
})

export function CalendarView() {
  const {
    calendarView,
    calendarDate,
    setCalendarView,
    setCalendarDate,
    openChoreForm,
    selectChoreInstance,
  } = useChores()

  const events = useCalendarEvents()
  const calDate = parseISO(calendarDate)

  const components = useMemo(
    () => ({
      event: ChoreEvent,
      toolbar: (props) => (
        <CalendarToolbar
          {...props}
          onNavigate={(action) => {
            if (action === 'TODAY') {
              setCalendarDate(toDateStr(new Date()))
            } else {
              props.onNavigate(action)
            }
          }}
          onView={(view) => {
            setCalendarView(view)
            props.onView(view)
          }}
        />
      ),
    }),
    [setCalendarView, setCalendarDate],
  )

  function handleNavigate(newDate) {
    setCalendarDate(toDateStr(newDate))
  }

  function handleSelectSlot({ start }) {
    openChoreForm({ initialDate: toDateStr(start) })
  }

  function handleSelectEvent(event) {
    selectChoreInstance(event.choreId, event.instanceDate)
  }

  return (
    <div className="h-full flex flex-col bg-white">
      <Calendar
        localizer={localizer}
        events={events}
        view={calendarView}
        date={calDate}
        onNavigate={handleNavigate}
        onView={setCalendarView}
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        selectable
        components={components}
        style={{ flex: 1, minHeight: 0 }}
        eventPropGetter={() => ({ style: { margin: '1px 2px' } })}
        dayPropGetter={(date) => {
          const today = toDateStr(new Date())
          const d = toDateStr(date)
          return d === today ? { className: 'rbc-today' } : {}
        }}
      />
    </div>
  )
}
