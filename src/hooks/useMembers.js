import { v4 as uuidv4 } from 'uuid'
import { useAppContext } from './useAppContext'
import {
  ADD_MEMBER,
  UPDATE_MEMBER,
  DELETE_MEMBER,
  OPEN_MEMBER_FORM,
  CLOSE_MEMBER_FORM,
} from '../actions/actionTypes'
import { getNextColor } from '../utils/colors'

export function useMembers() {
  const { state, dispatch } = useAppContext()
  const { members } = state

  function addMember(data) {
    const color = data.color || getNextColor(members)
    dispatch({
      type: ADD_MEMBER,
      payload: { id: uuidv4(), ...data, color },
    })
  }

  function updateMember(member) {
    dispatch({ type: UPDATE_MEMBER, payload: member })
  }

  function deleteMember(id) {
    dispatch({ type: DELETE_MEMBER, payload: id })
  }

  function getMemberById(id) {
    return members.find((m) => m.id === id) || null
  }

  function openMemberForm(memberId = null) {
    dispatch({ type: OPEN_MEMBER_FORM, payload: { memberId } })
  }

  function closeMemberForm() {
    dispatch({ type: CLOSE_MEMBER_FORM })
  }

  const editingMember = state.ui.editingMemberId
    ? getMemberById(state.ui.editingMemberId)
    : null

  return {
    members,
    addMember,
    updateMember,
    deleteMember,
    getMemberById,
    openMemberForm,
    closeMemberForm,
    memberFormOpen: state.ui.memberFormOpen,
    editingMemberId: state.ui.editingMemberId,
    editingMember,
  }
}
