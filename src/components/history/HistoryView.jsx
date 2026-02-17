import { useState, useMemo } from 'react'
import { useChores } from '../../hooks/useChores'
import { useMembers } from '../../hooks/useMembers'
import { MemberChip } from '../members/MemberChip'
import { formatDisplayDate } from '../../utils/dateHelpers'

export function HistoryView() {
  const { chores } = useChores()
  const { members, getMemberById } = useMembers()
  const [filterMemberId, setFilterMemberId] = useState('')

  const rows = useMemo(() => {
    const all = []
    chores.forEach((chore) => {
      chore.completions.forEach((c) => {
        all.push({
          choreId: chore.id,
          choreTitle: chore.title,
          date: c.date,
          completedAt: c.completedAt,
          completedBy: c.completedBy,
        })
      })
    })
    // Sort newest first
    all.sort((a, b) => b.completedAt.localeCompare(a.completedAt))

    if (filterMemberId) {
      return all.filter((r) => r.completedBy === filterMemberId)
    }
    return all
  }, [chores, filterMemberId])

  return (
    <div className="h-full overflow-y-auto p-4">
      <div className="max-w-3xl mx-auto">
        {/* Filter bar */}
        <div className="flex items-center gap-3 mb-4">
          <label className="text-sm font-medium text-gray-700 shrink-0">
            Filter by member:
          </label>
          <select
            value={filterMemberId}
            onChange={(e) => setFilterMemberId(e.target.value)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">All members</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
          {rows.length > 0 && (
            <span className="ml-auto text-xs text-gray-400">
              {rows.length} completion{rows.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>

        {rows.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-gray-500 text-sm">
              {filterMemberId ? 'No completions for this member.' : 'No chore completions yet.'}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Chore
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Date
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Completed at
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    By
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => {
                  const member = row.completedBy ? getMemberById(row.completedBy) : null
                  return (
                    <tr
                      key={`${row.choreId}-${row.date}-${i}`}
                      className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-3 font-medium text-gray-900">
                        {row.choreTitle}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {formatDisplayDate(row.date)}
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs">
                        {new Date(row.completedAt).toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        <MemberChip member={member} size="xs" />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
