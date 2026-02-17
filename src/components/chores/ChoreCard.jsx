import { isChoreComplete } from '../../utils/recurrence'
import { MemberChip } from '../members/MemberChip'
import { PriorityBadge, TagBadge } from '../ui/Badge'
import { useChores } from '../../hooks/useChores'
import { useMembers } from '../../hooks/useMembers'

const PRIORITY_LEFT = {
  high: 'border-l-red-500',
  medium: 'border-l-amber-400',
  low: 'border-l-gray-300',
}

export function ChoreCard({ chore, instanceDate }) {
  const { selectChoreInstance, completeChoreInstance, uncompleteChoreInstance } = useChores()
  const { getMemberById } = useMembers()

  const completed = isChoreComplete(chore, instanceDate)
  const assignee = chore.assigneeId ? getMemberById(chore.assigneeId) : null

  return (
    <div
      className={[
        'bg-white rounded-lg border border-gray-200 p-4 flex gap-3 cursor-pointer',
        'hover:shadow-md transition-shadow border-l-4',
        PRIORITY_LEFT[chore.priority] || 'border-l-gray-300',
        completed ? 'opacity-60' : '',
      ].join(' ')}
      onClick={() => selectChoreInstance(chore.id, instanceDate)}
    >
      {/* Complete toggle */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          if (completed) {
            uncompleteChoreInstance(chore.id, instanceDate)
          } else {
            completeChoreInstance(chore.id, instanceDate)
          }
        }}
        className="shrink-0 mt-0.5"
        title={completed ? 'Mark incomplete' : 'Mark complete'}
      >
        <span
          className={[
            'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors',
            completed
              ? 'bg-emerald-500 border-emerald-500 text-white'
              : 'border-gray-300 hover:border-emerald-400',
          ].join(' ')}
        >
          {completed && (
            <svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </span>
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p
            className={[
              'text-sm font-medium text-gray-900',
              completed ? 'line-through text-gray-400' : '',
            ].join(' ')}
          >
            {chore.title}
          </p>
          <PriorityBadge priority={chore.priority} />
        </div>

        {chore.description && (
          <p className="text-xs text-gray-500 mt-0.5 truncate">{chore.description}</p>
        )}

        <div className="flex items-center gap-3 mt-2 flex-wrap">
          <MemberChip member={assignee} size="xs" />
          {chore.dueTime && (
            <span className="text-xs text-gray-400">{chore.dueTime}</span>
          )}
          {chore.tags?.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
      </div>
    </div>
  )
}
