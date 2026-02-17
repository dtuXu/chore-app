export function MemberChip({ member, size = 'sm', showName = true }) {
  if (!member) {
    return (
      <span className="inline-flex items-center gap-1.5 text-gray-400 text-sm">
        <span className="w-5 h-5 rounded-full bg-gray-200 border border-dashed border-gray-400 shrink-0" />
        {showName && <span>Unassigned</span>}
      </span>
    )
  }

  const sizeClasses = {
    xs: 'w-4 h-4 text-xs',
    sm: 'w-5 h-5 text-xs',
    md: 'w-7 h-7 text-sm',
    lg: 'w-9 h-9 text-base',
  }

  const initial = member.name.charAt(0).toUpperCase()

  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-semibold text-white shrink-0`}
        style={{ backgroundColor: member.color }}
        title={member.name}
      >
        {initial}
      </span>
      {showName && (
        <span className="text-sm text-gray-700 truncate">{member.name}</span>
      )}
    </span>
  )
}
