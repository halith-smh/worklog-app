import { useState, useCallback, useEffect } from 'react'
import { loadEntries, saveEntries } from '../utils/storage'
import { uid, extractTags } from '../utils/helpers'

export function useWorkLog() {
  const [entries, setEntries] = useState(() => loadEntries())

  useEffect(() => {
    saveEntries(entries)
  }, [entries])

  const addEntry = useCallback((text) => {
    if (!text.trim()) return
    const entry = {
      id: uid(),
      text: text.trim(),
      tags: extractTags(text),
      timestamp: Date.now(),
    }
    setEntries((prev) => [entry, ...prev])
  }, [])

  const updateEntry = useCallback((id, newText) => {
    if (!newText.trim()) return
    setEntries((prev) =>
      prev.map((e) =>
        e.id === id
          ? { ...e, text: newText.trim(), tags: extractTags(newText) }
          : e
      )
    )
  }, [])

  const deleteEntry = useCallback((id) => {
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }, [])

  return { entries, addEntry, updateEntry, deleteEntry }
}
