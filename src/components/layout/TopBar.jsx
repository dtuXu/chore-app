import { useChores } from '../../hooks/useChores'

const VIEW_LABELS = {
  calendar: 'Calendar',
  list: 'Chore List',
  history: 'History',
}

export function TopBar({ onMenuClick }) {
  const { activeView, openChoreForm } = useChores()

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center px-4 gap-3 shrink-0 z-10">
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="md:hidden p-2 rounded-md text-gray-500 hover:bg-gray-100"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <div className="flex-1 flex items-center gap-2">
        <span className="text-gray-400 text-sm hidden md:block">
          Office Chore Manager
        </span>
        <span className="text-gray-300 hidden md:block">/</span>
        <h1 className="text-gray-900 font-semibold text-sm">{VIEW_LABELS[activeView]}</h1>
      </div>

      <button
        onClick={() => openChoreForm()}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Add Chore
      </button>
    </header>
  )
}
