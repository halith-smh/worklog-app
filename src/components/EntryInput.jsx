import { useRef, useEffect } from 'react'

export default function EntryInput({ onSubmit, inputRef: externalRef }) {
  const localRef = useRef(null)
  const ref = externalRef || localRef

  useEffect(() => {
    ref.current?.focus()
  }, [])

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      const val = e.target.value
      if (val.trim()) {
        onSubmit(val)
        e.target.value = ''
      }
    }
  }

  return (
    <div className="input-wrap">
      <div className="input-inner">
        <span className="input-prompt">›_</span>
        <input
          ref={ref}
          className="main-input"
          type="text"
          placeholder="What did you work on?  #tag to categorise"
          onKeyDown={handleKeyDown}
          autoComplete="off"
          spellCheck="true"
        />
        <span className="input-hint">↵ to log</span>
      </div>
    </div>
  )
}
