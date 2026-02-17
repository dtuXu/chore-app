const DAYS = [
  { num: 0, label: 'Sun' },
  { num: 1, label: 'Mon' },
  { num: 2, label: 'Tue' },
  { num: 3, label: 'Wed' },
  { num: 4, label: 'Thu' },
  { num: 5, label: 'Fri' },
  { num: 6, label: 'Sat' },
]

export function RecurrenceFields({ recurrence, onChange, errors = {} }) {
  function set(key, value) {
    onChange({ ...recurrence, [key]: value })
  }

  function toggleDay(num) {
    const current = recurrence.daysOfWeek || []
    const next = current.includes(num)
      ? current.filter((d) => d !== num)
      : [...current, num].sort((a, b) => a - b)
    set('daysOfWeek', next)
  }

  return (
    <div className="flex flex-col gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
      <p className="text-sm font-medium text-gray-700">Recurrence</p>

      {/* Type */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-600">Repeat</label>
        <div className="grid grid-cols-4 gap-1">
          {['none', 'daily', 'weekly', 'monthly'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => set('type', t)}
              className={[
                'px-2 py-1.5 rounded-md text-xs font-medium capitalize transition-colors',
                recurrence.type === t
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50',
              ].join(' ')}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {recurrence.type !== 'none' && (
        <>
          {/* Interval */}
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-gray-600 whitespace-nowrap">
              Every
            </label>
            <input
              type="number"
              min="1"
              max="365"
              value={recurrence.interval}
              onChange={(e) => set('interval', Math.max(1, parseInt(e.target.value) || 1))}
              className="w-16 px-2 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-xs text-gray-500">
              {recurrence.type === 'daily'
                ? 'day(s)'
                : recurrence.type === 'weekly'
                  ? 'week(s)'
                  : 'month(s)'}
            </span>
          </div>

          {/* Days of week (weekly only) */}
          {recurrence.type === 'weekly' && (
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600">On days</label>
              <div className="flex gap-1">
                {DAYS.map(({ num, label }) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => toggleDay(num)}
                    className={[
                      'w-9 h-9 rounded-full text-xs font-medium transition-colors',
                      (recurrence.daysOfWeek || []).includes(num)
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50',
                    ].join(' ')}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {errors.daysOfWeek && (
                <p className="text-xs text-red-600">{errors.daysOfWeek}</p>
              )}
            </div>
          )}

          {/* End date */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600">
              End date <span className="text-gray-400">(optional)</span>
            </label>
            <input
              type="date"
              value={recurrence.endDate || ''}
              onChange={(e) => set('endDate', e.target.value || null)}
              className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.endDate && (
              <p className="text-xs text-red-600">{errors.endDate}</p>
            )}
          </div>
        </>
      )}
    </div>
  )
}
