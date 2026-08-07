import { useState, useRef, useEffect } from 'react'
import { formatTime } from '../utils/helpers'

export default function EntryItem({ entry, onUpdate, onDelete, onTagClick }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(entry.text)
  const editRef = useRef(null)

  useEffect(() => {
    if (editing && editRef.current) {
      editRef.current.focus()
      const len = editRef.current.value.length
      editRef.current.setSelectionRange(len, len)
    }
  }, [editing])

  function startEdit() {
    setDraft(entry.text)
    setEditing(true)
  }

  function commitEdit() {
    if (draft.trim() && draft.trim() !== entry.text) {
      onUpdate(entry.id, draft.trim())
    }
    setEditing(false)
  }

  function handleEditKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      commitEdit()
    }
    if (e.key === 'Escape') {
      setEditing(false)
      setDraft(entry.text)
    }
  }

  function renderText(text) {
    const parts = text.split(/(#[\w-]+)/g)
    return parts.map((part, i) =>
      /^#[\w-]+$/.test(part) ? (
        <span
          key={i}
          className="entry-tag"
          onClick={(e) => {
            e.stopPropagation()
            onTagClick(part.toLowerCase())
          }}
        >
          {part}
        </span>
      ) : (
        <span key={i}>{part}</span>
      )
    )
  }

  return (
    <div className="entry-item">
      <span className="entry-time">{formatTime(entry.timestamp)}</span>

      {editing ? (
        <div className="entry-edit-wrap">
          <textarea
            ref={editRef}
            className="entry-edit-input"
            value={draft}
            rows={Math.max(1, Math.ceil(draft.length / 60))}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleEditKey}
            onBlur={commitEdit}
          />
          <div className="entry-edit-hint">↵ save · esc cancel</div>
        </div>
      ) : (
        <div className="entry-body" onClick={startEdit}>
          <div className="entry-text">{renderText(entry.text)}</div>
        </div>
      )}

      <button
        className="entry-delete"
        onClick={(e) => {
          e.stopPropagation()
          onDelete(entry.id)
        }}
        aria-label="Delete entry"
        title="Delete"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  )
}
