import { format } from 'date-fns'

const VIEWS = ['month', 'week', 'day']

export function CalendarToolbar({ date, view, onNavigate, onView }) {
  const label = format(date, view === 'day' ? 'EEEE, MMMM d yyyy' : 'MMMM yyyy')

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-gray-200 shrink-0">
      {/* Navigation */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => onNavigate('PREV')}
          className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
          aria-label="Previous"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => onNavigate('TODAY')}
          className="px-2.5 py-1 text-xs font-medium text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
        >
          Today
        </button>
        <button
          onClick={() => onNavigate('NEXT')}
          className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
          aria-label="Next"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Date label */}
      <h2 className="text-sm font-semibold text-gray-900">{label}</h2>

      {/* View switcher */}
      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
        {VIEWS.map((v) => (
          <button
            key={v}
            onClick={() => onView(v)}
            className={[
              'px-3 py-1.5 text-xs font-medium transition-colors capitalize',
              view === v
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-50',
            ].join(' ')}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  )
}
