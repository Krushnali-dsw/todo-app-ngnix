import React, { useEffect, useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import { loadTodos, saveTodos } from './localStorage'

export default function App() {
  const [todos, setTodos] = useState([])

  useEffect(() => {
    const initial = loadTodos()
    setTodos(initial)
  }, [])

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  function addTodo(text) {
    const newTodo = { id: Date.now().toString(), text, completed: false }
    setTodos([newTodo, ...todos])
  }

  function updateTodo(id, updates) {
    setTodos(todos.map(t => (t.id === id ? { ...t, ...updates } : t)))
  }

  function deleteTodo(id) {
    setTodos(todos.filter(t => t.id !== id))
  }

  return (
    <div className="app">
      <h1>Todo App</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onUpdate={updateTodo} onDelete={deleteTodo} />
    </div>
  )
}
