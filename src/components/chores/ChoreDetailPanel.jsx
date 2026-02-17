import { useEffect } from 'react'
import { useChores } from '../../hooks/useChores'
import { useMembers } from '../../hooks/useMembers'
import { isChoreComplete } from '../../utils/recurrence'
import { MemberChip } from '../members/MemberChip'
import { PriorityBadge, TagBadge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { formatDisplayDateTime } from '../../utils/dateHelpers'

export function ChoreDetailPanel() {
  const {
    selectedChore,
    selectedInstanceDate,
    clearSelection,
    completeChoreInstance,
    uncompleteChoreInstance,
    deleteChore,
    openChoreForm,
  } = useChores()
  const { getMemberById } = useMembers()

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') clearSelection()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [clearSelection])

  if (!selectedChore || !selectedInstanceDate) return null

  const chore = selectedChore
  const dateStr = selectedInstanceDate
  const completed = isChoreComplete(chore, dateStr)
  const assignee = chore.assigneeId ? getMemberById(chore.assigneeId) : null

  const recLabel = (() => {
    const r = chore.recurrence
    if (r.type === 'none') return 'One-time'
    const intervalPart = r.interval > 1 ? `Every ${r.interval} ` : ''
    if (r.type === 'daily') return `${intervalPart}Daily`
    if (r.type === 'weekly') {
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      const dayNames = (r.daysOfWeek || []).map((d) => days[d]).join(', ')
      return `${intervalPart}Weekly on ${dayNames}`
    }
    if (r.type === 'monthly') return `${intervalPart}Monthly`
    return ''
  })()

  const completionForDate = chore.completions.find((c) => c.date === dateStr)

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-30 bg-black/20"
        onClick={clearSelection}
      />

      {/* Panel */}
      <aside className="fixed right-0 top-0 bottom-0 z-40 w-full max-w-sm bg-white shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-gray-200 shrink-0">
          <div className="flex-1 min-w-0 pr-3">
            <h2 className="text-base font-semibold text-gray-900 truncate">
              {chore.title}
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              {formatDisplayDateTime(dateStr, chore.dueTime)}
            </p>
          </div>
          <button
            onClick={clearSelection}
            className="p-1.5 rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-600 shrink-0"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {/* Status badge */}
          {completed && (
            <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 border border-emerald-200 rounded-lg">
              <svg className="w-4 h-4 text-emerald-600 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <div className="text-xs">
                <p className="font-medium text-emerald-800">Completed</p>
                {completionForDate && (
                  <p className="text-emerald-600">
                    {new Date(completionForDate.completedAt).toLocaleString()}
                    {completionForDate.completedBy &&
                      ` by ${getMemberById(completionForDate.completedBy)?.name || 'someone'}`}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Meta */}
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-500">Assignee</span>
              <MemberChip member={assignee} size="sm" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500">Priority</span>
              <PriorityBadge priority={chore.priority} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500">Recurrence</span>
              <span className="text-gray-700 text-xs">{recLabel}</span>
            </div>
            {chore.recurrence.endDate && (
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Ends</span>
                <span className="text-gray-700 text-xs">{chore.recurrence.endDate}</span>
              </div>
            )}
          </div>

          {/* Description */}
          {chore.description && (
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">Description</p>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{chore.description}</p>
            </div>
          )}

          {/* Tags */}
          {chore.tags && chore.tags.length > 0 && (
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1.5">Tags</p>
              <div className="flex flex-wrap gap-1">
                {chore.tags.map((tag) => (
                  <TagBadge key={tag} tag={tag} />
                ))}
              </div>
            </div>
          )}

          {/* Completion history for this chore */}
          {chore.completions.length > 0 && (
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1.5">
                Completion history ({chore.completions.length})
              </p>
              <ul className="flex flex-col gap-1 max-h-36 overflow-y-auto">
                {[...chore.completions]
                  .sort((a, b) => b.date.localeCompare(a.date))
                  .map((c) => (
                    <li
                      key={c.date}
                      className="flex items-center gap-2 text-xs text-gray-500 py-1 border-b border-gray-100 last:border-0"
                    >
                      <svg className="w-3 h-3 text-emerald-500 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="font-medium text-gray-700">{c.date}</span>
                      {c.completedBy && (
                        <span>by {getMemberById(c.completedBy)?.name || '?'}</span>
                      )}
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="p-4 border-t border-gray-200 flex flex-col gap-2 shrink-0">
          {completed ? (
            <Button
              variant="secondary"
              className="w-full justify-center"
              onClick={() => uncompleteChoreInstance(chore.id, dateStr)}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
              </svg>
              Undo Completion
            </Button>
          ) : (
            <Button
              variant="success"
              className="w-full justify-center"
              onClick={() => completeChoreInstance(chore.id, dateStr)}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Mark Complete
            </Button>
          )}
          <div className="flex gap-2">
            <Button
              variant="secondary"
              className="flex-1 justify-center"
              onClick={() => {
                clearSelection()
                openChoreForm({ choreId: chore.id })
              }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit
            </Button>
            <Button
              variant="danger"
              className="flex-1 justify-center"
              onClick={() => {
                if (confirm('Delete this chore? This will remove all its occurrences and history.')) {
                  deleteChore(chore.id)
                  clearSelection()
                }
              }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}
