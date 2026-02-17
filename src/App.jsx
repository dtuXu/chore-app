import { useChores } from './hooks/useChores'
import { useMembers } from './hooks/useMembers'
import { AppShell } from './components/layout/AppShell'
import { CalendarView } from './components/calendar/CalendarView'
import { ChoreList } from './components/chores/ChoreList'
import { HistoryView } from './components/history/HistoryView'
import { ChoreFormModal } from './components/chores/ChoreFormModal'
import { MemberFormModal } from './components/members/MemberFormModal'
import { ChoreDetailPanel } from './components/chores/ChoreDetailPanel'

function AppContent() {
  const { activeView, choreFormOpen, selectedChoreId } = useChores()
  const { memberFormOpen } = useMembers()

  return (
    <AppShell>
      {activeView === 'calendar' && <CalendarView />}
      {activeView === 'list' && <ChoreList />}
      {activeView === 'history' && <HistoryView />}

      {choreFormOpen && <ChoreFormModal />}
      {memberFormOpen && <MemberFormModal />}
      {selectedChoreId && <ChoreDetailPanel />}
    </AppShell>
  )
}

export default function App() {
  return <AppContent />
}
