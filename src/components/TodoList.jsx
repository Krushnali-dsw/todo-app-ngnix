import React from 'react'
import TodoItem from './TodoItem'

export default function TodoList({ todos, onUpdate, onDelete }) {
  if (!todos.length) return <p className="empty">No todos yet.</p>

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </ul>
  )
}
