const PRIORITY_BORDER = {
  high: 'border-l-red-500',
  medium: 'border-l-amber-400',
  low: 'border-l-gray-300',
}

export function ChoreEvent({ event }) {
  const { title, completed, priority, assignee, color, allDay } = event

  if (allDay) {
    return (
      <div
        className={[
          'flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium truncate',
          'border-l-2',
          PRIORITY_BORDER[priority] || 'border-l-gray-300',
          completed
            ? 'bg-gray-100 text-gray-400 line-through'
            : 'text-white',
        ].join(' ')}
        style={!completed ? { backgroundColor: color + 'cc' } : undefined}
        title={title}
      >
        {assignee && (
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: assignee.color }}
          />
        )}
        <span className="truncate">{title}</span>
        {completed && (
          <svg className="w-3 h-3 shrink-0 text-green-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        )}
      </div>
    )
  }

  return (
    <div
      className={[
        'flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium truncate h-full',
        'border-l-2',
        PRIORITY_BORDER[priority] || 'border-l-gray-300',
        completed
          ? 'bg-gray-100 text-gray-400 line-through'
          : 'text-white',
      ].join(' ')}
      style={!completed ? { backgroundColor: color + 'cc' } : undefined}
      title={title}
    >
      <span className="truncate">{title}</span>
      {completed && (
        <svg className="w-3 h-3 shrink-0 text-green-500" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      )}
    </div>
  )
}
