import { v4 as uuidv4 } from 'uuid'
import { useAppContext } from './useAppContext'
import {
  ADD_CHORE,
  UPDATE_CHORE,
  DELETE_CHORE,
  COMPLETE_CHORE_INSTANCE,
  UNCOMPLETE_CHORE_INSTANCE,
  OPEN_CHORE_FORM,
  CLOSE_CHORE_FORM,
  SELECT_CHORE_INSTANCE,
  CLEAR_SELECTION,
  SET_ACTIVE_VIEW,
  SET_CALENDAR_VIEW,
  SET_CALENDAR_DATE,
} from '../actions/actionTypes'

export function useChores() {
  const { state, dispatch } = useAppContext()
  const { chores, ui } = state

  function addChore(data) {
    dispatch({
      type: ADD_CHORE,
      payload: {
        id: uuidv4(),
        completions: [],
        createdAt: new Date().toISOString(),
        ...data,
      },
    })
  }

  function updateChore(chore) {
    dispatch({ type: UPDATE_CHORE, payload: chore })
  }

  function deleteChore(id) {
    dispatch({ type: DELETE_CHORE, payload: id })
  }

  function completeChoreInstance(choreId, date, completedBy = null) {
    dispatch({ type: COMPLETE_CHORE_INSTANCE, payload: { choreId, date, completedBy } })
  }

  function uncompleteChoreInstance(choreId, date) {
    dispatch({ type: UNCOMPLETE_CHORE_INSTANCE, payload: { choreId, date } })
  }

  function openChoreForm(options = {}) {
    dispatch({
      type: OPEN_CHORE_FORM,
      payload: {
        mode: options.choreId ? 'edit' : 'add',
        initialDate: options.initialDate || null,
        choreId: options.choreId || null,
      },
    })
  }

  function closeChoreForm() {
    dispatch({ type: CLOSE_CHORE_FORM })
  }

  function selectChoreInstance(choreId, instanceDate) {
    dispatch({ type: SELECT_CHORE_INSTANCE, payload: { choreId, instanceDate } })
  }

  function clearSelection() {
    dispatch({ type: CLEAR_SELECTION })
  }

  function setActiveView(view) {
    dispatch({ type: SET_ACTIVE_VIEW, payload: view })
  }

  function setCalendarView(view) {
    dispatch({ type: SET_CALENDAR_VIEW, payload: view })
  }

  function setCalendarDate(dateStr) {
    dispatch({ type: SET_CALENDAR_DATE, payload: dateStr })
  }

  function getChoreById(id) {
    return chores.find((c) => c.id === id) || null
  }

  const selectedChore = ui.selectedChoreId ? getChoreById(ui.selectedChoreId) : null
  const editingChore = ui.editingChoreId ? getChoreById(ui.editingChoreId) : null

  return {
    chores,
    addChore,
    updateChore,
    deleteChore,
    completeChoreInstance,
    uncompleteChoreInstance,
    openChoreForm,
    closeChoreForm,
    selectChoreInstance,
    clearSelection,
    setActiveView,
    setCalendarView,
    setCalendarDate,
    getChoreById,
    selectedChore,
    editingChore,
    choreFormOpen: ui.choreFormOpen,
    choreFormMode: ui.choreFormMode,
    choreFormInitialDate: ui.choreFormInitialDate,
    editingChoreId: ui.editingChoreId,
    selectedChoreId: ui.selectedChoreId,
    selectedInstanceDate: ui.selectedInstanceDate,
    activeView: ui.activeView,
    calendarView: ui.calendarView,
    calendarDate: ui.calendarDate,
  }
}
