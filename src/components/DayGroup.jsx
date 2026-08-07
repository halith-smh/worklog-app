import EntryItem from './EntryItem'
import { dayLabel } from '../utils/helpers'

export default function DayGroup({ group, onUpdate, onDelete, onTagClick }) {
  const { text, cls } = dayLabel(group.key)

  return (
    <div className="day-group">
      <div className="day-header">
        <span className={`day-label ${cls}`}>{text}</span>
        <div className="day-divider" />
        <span className="day-count">{group.entries.length}</span>
      </div>
      <div className="entry-list">
        {group.entries.map((entry) => (
          <EntryItem
            key={entry.id}
            entry={entry}
            onUpdate={onUpdate}
            onDelete={onDelete}
            onTagClick={onTagClick}
          />
        ))}
      </div>
    </div>
  )
}
