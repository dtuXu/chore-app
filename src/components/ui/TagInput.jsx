import { useState } from 'react'
import { TagBadge } from './Badge'

export function TagInput({ tags = [], onChange, placeholder = 'Add tag…' }) {
  const [input, setInput] = useState('')

  function addTag(raw) {
    const tag = raw.trim().replace(/,+$/, '').trim()
    if (!tag || tags.includes(tag)) return
    onChange([...tags, tag])
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addTag(input)
      setInput('')
    } else if (e.key === 'Backspace' && !input && tags.length) {
      onChange(tags.slice(0, -1))
    }
  }

  function handleBlur() {
    if (input) {
      addTag(input)
      setInput('')
    }
  }

  function removeTag(tag) {
    onChange(tags.filter((t) => t !== tag))
  }

  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">Tags</label>
      <div className="flex flex-wrap gap-1.5 p-2 rounded-lg border border-gray-300 bg-white min-h-[42px] focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent">
        {tags.map((tag) => (
          <TagBadge key={tag} tag={tag} onRemove={removeTag} />
        ))}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          placeholder={tags.length === 0 ? placeholder : ''}
          className="flex-1 min-w-[80px] text-sm text-gray-900 placeholder:text-gray-400 outline-none bg-transparent"
        />
      </div>
      <p className="text-xs text-gray-400">Press Enter or comma to add</p>
    </div>
  )
}
