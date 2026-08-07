const STORAGE_KEY = 'worklog_entries_v1'

export function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (e) =>
        e &&
        typeof e.id === 'string' &&
        typeof e.text === 'string' &&
        typeof e.timestamp === 'number'
    )
  } catch {
    console.warn('[worklog] Corrupted localStorage — starting fresh.')
    return []
  }
}

export function saveEntries(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  } catch (err) {
    console.warn('[worklog] Could not save to localStorage:', err)
  }
}
