import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import { Modal } from '../ui/Modal'
import { Input } from '../ui/Input'
import { Textarea } from '../ui/Textarea'
import { Select } from '../ui/Select'
import { Button } from '../ui/Button'
import { TagInput } from '../ui/TagInput'
import { RecurrenceFields } from './RecurrenceFields'
import { useChores } from '../../hooks/useChores'
import { useMembers } from '../../hooks/useMembers'

const DEFAULT_RECURRENCE = {
  type: 'none',
  interval: 1,
  daysOfWeek: [],
  endDate: null,
}

function buildInitialForm(chore, initialDate) {
  if (chore) {
    return {
      title: chore.title,
      description: chore.description || '',
      dueDate: chore.dueDate,
      dueTime: chore.dueTime || '',
      assigneeId: chore.assigneeId || '',
      priority: chore.priority,
      tags: chore.tags || [],
      recurrence: { ...DEFAULT_RECURRENCE, ...chore.recurrence },
    }
  }
  return {
    title: '',
    description: '',
    dueDate: initialDate || format(new Date(), 'yyyy-MM-dd'),
    dueTime: '',
    assigneeId: '',
    priority: 'medium',
    tags: [],
    recurrence: { ...DEFAULT_RECURRENCE },
  }
}

export function ChoreFormModal() {
  const {
    closeChoreForm,
    addChore,
    updateChore,
    choreFormMode,
    choreFormInitialDate,
    editingChore,
  } = useChores()
  const { members } = useMembers()

  const [form, setForm] = useState(() =>
    buildInitialForm(editingChore, choreFormInitialDate),
  )
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setForm(buildInitialForm(editingChore, choreFormInitialDate))
    setErrors({})
  }, [editingChore, choreFormInitialDate])

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function validate() {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required'
    if (!form.dueDate) e.dueDate = 'Due date is required'
    if (form.recurrence.type === 'weekly' && form.recurrence.daysOfWeek.length === 0) {
      e.daysOfWeek = 'Select at least one day'
    }
    if (
      form.recurrence.endDate &&
      form.dueDate &&
      form.recurrence.endDate < form.dueDate
    ) {
      e.endDate = 'End date must be on or after the due date'
    }
    if (form.recurrence.interval < 1) {
      e.interval = 'Interval must be at least 1'
    }
    return e
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      dueDate: form.dueDate,
      dueTime: form.dueTime || null,
      assigneeId: form.assigneeId || null,
      priority: form.priority,
      tags: form.tags,
      recurrence: {
        type: form.recurrence.type,
        interval: Math.max(1, Number(form.recurrence.interval) || 1),
        daysOfWeek: form.recurrence.daysOfWeek,
        endDate: form.recurrence.endDate || null,
      },
    }

    if (choreFormMode === 'edit' && editingChore) {
      updateChore({ ...editingChore, ...payload })
    } else {
      addChore(payload)
    }
    closeChoreForm()
  }

  const recurrenceErrors = {}
  if (errors.daysOfWeek) recurrenceErrors.daysOfWeek = errors.daysOfWeek
  if (errors.endDate) recurrenceErrors.endDate = errors.endDate

  return (
    <Modal
      title={choreFormMode === 'edit' ? 'Edit Chore' : 'Add Chore'}
      onClose={closeChoreForm}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
        {/* Title */}
        <Input
          label="Title *"
          value={form.title}
          onChange={(e) => setField('title', e.target.value)}
          placeholder="e.g. Clean kitchen"
          error={errors.title}
          autoFocus
        />

        {/* Description */}
        <Textarea
          label="Description"
          value={form.description}
          onChange={(e) => setField('description', e.target.value)}
          placeholder="Optional notes…"
          rows={2}
        />

        {/* Date + Time row */}
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Due date *"
            type="date"
            value={form.dueDate}
            onChange={(e) => setField('dueDate', e.target.value)}
            error={errors.dueDate}
          />
          <Input
            label="Time (optional)"
            type="time"
            value={form.dueTime}
            onChange={(e) => setField('dueTime', e.target.value)}
          />
        </div>

        {/* Assignee + Priority row */}
        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Assignee"
            value={form.assigneeId}
            onChange={(e) => setField('assigneeId', e.target.value)}
          >
            <option value="">Unassigned</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </Select>

          <Select
            label="Priority"
            value={form.priority}
            onChange={(e) => setField('priority', e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>
        </div>

        {/* Tags */}
        <TagInput
          tags={form.tags}
          onChange={(tags) => setField('tags', tags)}
        />

        {/* Recurrence */}
        <RecurrenceFields
          recurrence={form.recurrence}
          onChange={(rec) => setField('recurrence', rec)}
          errors={recurrenceErrors}
        />

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-2 border-t border-gray-200">
          <Button variant="secondary" type="button" onClick={closeChoreForm}>
            Cancel
          </Button>
          <Button type="submit">
            {choreFormMode === 'edit' ? 'Save Changes' : 'Add Chore'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
