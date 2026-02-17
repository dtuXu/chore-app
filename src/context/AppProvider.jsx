import { useReducer, useEffect } from 'react'
import { format } from 'date-fns'
import { AppContext } from './AppContext'
import { appReducer } from '../reducers/appReducer'
import { loadState, saveState } from '../utils/localStorage'

const saved = loadState()

const initialState = {
  members: saved?.members || [],
  chores: saved?.chores || [],
  ui: {
    activeView: 'calendar',
    calendarView: 'month',
    calendarDate: format(new Date(), 'yyyy-MM-dd'),
    selectedChoreId: null,
    selectedInstanceDate: null,
    choreFormOpen: false,
    choreFormMode: 'add',
    choreFormInitialDate: null,
    editingChoreId: null,
    memberFormOpen: false,
    editingMemberId: null,
  },
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    saveState({ members: state.members, chores: state.chores })
  }, [state.members, state.chores])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}
