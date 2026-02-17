import { useState, useEffect } from 'react'
import { Modal } from '../ui/Modal'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'
import { ColorPicker } from '../ui/ColorPicker'
import { useMembers } from '../../hooks/useMembers'
import { getNextColor } from '../../utils/colors'

export function MemberFormModal() {
  const { members, addMember, updateMember, closeMemberForm, editingMember } = useMembers()

  const [name, setName] = useState('')
  const [color, setColor] = useState(() => getNextColor(members))
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingMember) {
      setName(editingMember.name)
      setColor(editingMember.color)
    } else {
      setName('')
      setColor(getNextColor(members))
    }
    setErrors({})
  }, [editingMember])

  function validate() {
    const e = {}
    if (!name.trim()) e.name = 'Name is required'
    return e
  }

  function handleSubmit(e) {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) {
      setErrors(e2)
      return
    }
    if (editingMember) {
      updateMember({ ...editingMember, name: name.trim(), color })
    } else {
      addMember({ name: name.trim(), color })
    }
    closeMemberForm()
  }

  return (
    <Modal
      title={editingMember ? 'Edit Member' : 'Add Member'}
      onClose={closeMemberForm}
      size="sm"
    >
      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
        <Input
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Alice"
          error={errors.name}
          autoFocus
        />
        <ColorPicker value={color} onChange={setColor} />
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" onClick={closeMemberForm} type="button">
            Cancel
          </Button>
          <Button type="submit">
            {editingMember ? 'Save Changes' : 'Add Member'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
