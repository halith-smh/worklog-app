import { useRef, useState, useEffect, useCallback, useMemo } from 'react'
import { useWorkLog } from './hooks/useWorkLog'
import EntryInput from './components/EntryInput'
import TagFilter from './components/TagFilter'
import DayGroup from './components/DayGroup'
import {
  groupByDay,
  getLastWorkingDayEntries,
  formatForSlack,
} from './utils/helpers'

export default function App() {
  const { entries, addEntry, updateEntry, deleteEntry } = useWorkLog()
  const inputRef = useRef(null)
  const [activeTag, setActiveTag] = useState(null)
  const [toast, setToast] = useState(null)
  const [copyState, setCopyState] = useState('idle')

  useEffect(() => {
    function onKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const allTags = useMemo(() => {
    const map = {}
    for (const e of entries) {
      for (const t of e.tags || []) {
        map[t] = (map[t] || 0) + 1
      }
    }
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .map(([tag, count]) => ({ tag, count }))
  }, [entries])

  const filtered = useMemo(() => {
    if (!activeTag) return entries
    return entries.filter((e) => e.tags?.includes(activeTag))
  }, [entries, activeTag])

  const grouped = useMemo(() => groupByDay(filtered), [filtered])

  const showToast = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2200)
  }, [])

  const handleTagClick = useCallback((tag) => {
    setActiveTag((prev) => (prev === tag ? null : tag))
  }, [])

  function handleCopyStandup() {
    const result = getLastWorkingDayEntries(entries)
    if (!result) {
      showToast('No entries from a previous day yet.')
      return
    }
    const text = formatForSlack(result.key, result.entries)
    navigator.clipboard.writeText(text).then(() => {
      setCopyState('copied')
      showToast('Copied to clipboard')
      setTimeout(() => setCopyState('idle'), 2000)
    })
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <span className="header-wordmark">Worklog</span>
          <span className="header-count">{entries.length} entries</span>
        </div>
        <div className="header-actions">
          <button
            className={`btn-standup ${copyState === 'copied' ? 'copied' : ''}`}
            onClick={handleCopyStandup}
            title="Copy last working day's entries for standup"
          >
            {copyState === 'copied' ? (
              <>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M2 6.5l3.5 3.5 5.5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Copied</span>
              </>
            ) : (
              <>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <rect x="4" y="4" width="7" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M4 3.5A1.5 1.5 0 0 1 5.5 2h4A1.5 1.5 0 0 1 11 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                <span>Copy standup</span>
              </>
            )}
          </button>
        </div>
      </header>

      <EntryInput onSubmit={addEntry} inputRef={inputRef} />

      {allTags.length > 0 && (
        <TagFilter
          allTags={allTags}
          activeTag={activeTag}
          onSelect={handleTagClick}
          onClear={() => setActiveTag(null)}
        />
      )}

      {grouped.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <div className="empty-title">
            {activeTag ? `No entries tagged ${activeTag}` : 'Nothing logged yet'}
          </div>
          <div className="empty-sub">
            {activeTag
              ? 'Try a different tag or clear the filter'
              : 'Type what you worked on and hit Enter'}
          </div>
        </div>
      ) : (
        grouped.map((group) => (
          <DayGroup
            key={group.key}
            group={group}
            onUpdate={updateEntry}
            onDelete={deleteEntry}
            onTagClick={handleTagClick}
          />
        ))
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
