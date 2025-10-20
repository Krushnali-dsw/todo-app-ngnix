import React, { useState } from 'react'

export default function TodoItem({ todo, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(todo.text)

  function save() {
    const trimmed = text.trim()
    if (!trimmed) return
    onUpdate(todo.id, { text: trimmed })
    setEditing(false)
  }

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={e => onUpdate(todo.id, { completed: e.target.checked })}
        aria-label={`toggle-${todo.id}`}
      />

      {editing ? (
        <>
          <input value={text} onChange={e => setText(e.target.value)} />
          <button onClick={save}>Save</button>
          <button onClick={() => { setEditing(false); setText(todo.text) }}>Cancel</button>
        </>
      ) : (
        <>
          <span className={todo.completed ? 'done' : ''}>{todo.text}</span>
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={() => onDelete(todo.id)}>Delete</button>
        </>
      )}
    </li>
  )
}
