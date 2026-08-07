export default function TagFilter({ allTags, activeTag, onSelect, onClear }) {
  if (allTags.length === 0) return null

  return (
    <div className="tag-bar">
      <span className="tag-bar-label">Tags</span>
      {allTags.map(({ tag, count }) => (
        <button
          key={tag}
          className={`tag-chip ${activeTag === tag ? 'active' : ''}`}
          onClick={() => (activeTag === tag ? onClear() : onSelect(tag))}
        >
          {tag}
          <span className="tag-chip-count">{count}</span>
        </button>
      ))}
      {activeTag && (
        <button className="tag-clear" onClick={onClear}>
          clear filter
        </button>
      )}
    </div>
  )
}
