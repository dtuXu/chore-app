import {
  ADD_MEMBER,
  UPDATE_MEMBER,
  DELETE_MEMBER,
  ADD_CHORE,
  UPDATE_CHORE,
  DELETE_CHORE,
  COMPLETE_CHORE_INSTANCE,
  UNCOMPLETE_CHORE_INSTANCE,
  SET_ACTIVE_VIEW,
  SET_CALENDAR_VIEW,
  SET_CALENDAR_DATE,
  SELECT_CHORE_INSTANCE,
  CLEAR_SELECTION,
  OPEN_CHORE_FORM,
  CLOSE_CHORE_FORM,
  OPEN_MEMBER_FORM,
  CLOSE_MEMBER_FORM,
} from '../actions/actionTypes'

export function appReducer(state, action) {
  switch (action.type) {
    // ── Members ──────────────────────────────────────────────
    case ADD_MEMBER:
      return { ...state, members: [...state.members, action.payload] }

    case UPDATE_MEMBER:
      return {
        ...state,
        members: state.members.map((m) =>
          m.id === action.payload.id ? action.payload : m,
        ),
      }

    case DELETE_MEMBER:
      return {
        ...state,
        members: state.members.filter((m) => m.id !== action.payload),
        chores: state.chores.map((c) =>
          c.assigneeId === action.payload ? { ...c, assigneeId: null } : c,
        ),
      }

    // ── Chores ───────────────────────────────────────────────
    case ADD_CHORE:
      return { ...state, chores: [...state.chores, action.payload] }

    case UPDATE_CHORE:
      return {
        ...state,
        chores: state.chores.map((c) =>
          c.id === action.payload.id ? action.payload : c,
        ),
      }

    case DELETE_CHORE:
      return {
        ...state,
        chores: state.chores.filter((c) => c.id !== action.payload),
        ui: {
          ...state.ui,
          selectedChoreId:
            state.ui.selectedChoreId === action.payload
              ? null
              : state.ui.selectedChoreId,
          selectedInstanceDate:
            state.ui.selectedChoreId === action.payload
              ? null
              : state.ui.selectedInstanceDate,
        },
      }

    case COMPLETE_CHORE_INSTANCE:
      return {
        ...state,
        chores: state.chores.map((c) => {
          if (c.id !== action.payload.choreId) return c
          const completion = {
            date: action.payload.date,
            completedAt: new Date().toISOString(),
            completedBy: action.payload.completedBy || null,
          }
          return { ...c, completions: [...c.completions, completion] }
        }),
      }

    case UNCOMPLETE_CHORE_INSTANCE:
      return {
        ...state,
        chores: state.chores.map((c) => {
          if (c.id !== action.payload.choreId) return c
          return {
            ...c,
            completions: c.completions.filter(
              (comp) => comp.date !== action.payload.date,
            ),
          }
        }),
      }

    // ── UI ───────────────────────────────────────────────────
    case SET_ACTIVE_VIEW:
      return { ...state, ui: { ...state.ui, activeView: action.payload } }

    case SET_CALENDAR_VIEW:
      return { ...state, ui: { ...state.ui, calendarView: action.payload } }

    case SET_CALENDAR_DATE:
      return { ...state, ui: { ...state.ui, calendarDate: action.payload } }

    case SELECT_CHORE_INSTANCE:
      return {
        ...state,
        ui: {
          ...state.ui,
          selectedChoreId: action.payload.choreId,
          selectedInstanceDate: action.payload.instanceDate,
        },
      }

    case CLEAR_SELECTION:
      return {
        ...state,
        ui: {
          ...state.ui,
          selectedChoreId: null,
          selectedInstanceDate: null,
        },
      }

    case OPEN_CHORE_FORM:
      return {
        ...state,
        ui: {
          ...state.ui,
          choreFormOpen: true,
          choreFormMode: action.payload?.mode || 'add',
          choreFormInitialDate: action.payload?.initialDate || null,
          editingChoreId: action.payload?.choreId || null,
        },
      }

    case CLOSE_CHORE_FORM:
      return {
        ...state,
        ui: {
          ...state.ui,
          choreFormOpen: false,
          choreFormInitialDate: null,
          editingChoreId: null,
        },
      }

    case OPEN_MEMBER_FORM:
      return {
        ...state,
        ui: {
          ...state.ui,
          memberFormOpen: true,
          editingMemberId: action.payload?.memberId || null,
        },
      }

    case CLOSE_MEMBER_FORM:
      return {
        ...state,
        ui: {
          ...state.ui,
          memberFormOpen: false,
          editingMemberId: null,
        },
      }

    default:
      return state
  }
}
