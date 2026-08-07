export function extractTags(text) {
  const matches = text.match(/#[\w-]+/g)
  return matches ? [...new Set(matches.map((t) => t.toLowerCase()))] : []
}

export function stripTags(text) {
  return text.replace(/#[\w-]+/g, '').replace(/\s{2,}/g, ' ').trim()
}

export function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}

export function formatTime(ts) {
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
}

export function dayKey(ts) {
  const d = new Date(ts)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function dayLabel(key) {
  const today = dayKey(Date.now())
  const yesterday = dayKey(Date.now() - 86400000)
  if (key === today) return { text: 'Today', cls: 'today' }
  if (key === yesterday) return { text: 'Yesterday', cls: 'yesterday' }
  const [y, m, d] = key.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return {
    text: date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }),
    cls: '',
  }
}

export function getLastWorkingDayEntries(entries) {
  const todayKey = dayKey(Date.now())
  const grouped = {}
  for (const e of entries) {
    const k = dayKey(e.timestamp)
    if (k === todayKey) continue
    if (!grouped[k]) grouped[k] = []
    grouped[k].push(e)
  }
  const keys = Object.keys(grouped).sort().reverse()
  if (!keys.length) return null
  return { key: keys[0], entries: grouped[keys[0]] }
}

export function formatForSlack(key, entries) {
  const { text: label } = dayLabel(key)
  const lines = entries
    .slice()
    .sort((a, b) => a.timestamp - b.timestamp)
    .map((e) => `• ${e.text}`)
  return `*${label}*\n${lines.join('\n')}`
}

export function groupByDay(entries) {
  const groups = {}
  for (const e of entries) {
    const k = dayKey(e.timestamp)
    if (!groups[k]) groups[k] = []
    groups[k].push(e)
  }
  return Object.keys(groups)
    .sort()
    .reverse()
    .map((k) => ({
      key: k,
      entries: groups[k].slice().sort((a, b) => b.timestamp - a.timestamp),
    }))
}
