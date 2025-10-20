import React, { useState, useEffect } from 'react'

export default function TodoForm({ onAdd, initial = '' }) {
  const [text, setText] = useState(initial)

  useEffect(() => setText(initial), [initial])

  function submit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
  }

  return (
    <form onSubmit={submit} className="todo-form">
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a todo"
        aria-label="todo-input"
      />
      <button type="submit">Add</button>
    </form>
  )
}
