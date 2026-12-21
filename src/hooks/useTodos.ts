import { useCallback, useEffect, useState } from 'react'
import type { Todo, TodoPriority } from '../types/todo'

const STORAGE_KEY = 'todo-app:todos'

function loadTodos(): Todo[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
  } catch {
    return []
  }
}

function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos())

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    } catch {
      // Ignore storage write errors (e.g. private browsing quota)
    }
  }, [todos])

  const addTodo = useCallback((title: string, priority: TodoPriority = 'medium') => {
    const trimmed = title.trim()
    if (!trimmed) return
    setTodos((prev) => [
      {
        id: createId(),
        title: trimmed,
        completed: false,
        priority,
        createdAt: Date.now(),
      },
      ...prev,
    ])
  }, [])

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
    )
  }, [])

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }, [])

  const editTodo = useCallback((id: string, title: string) => {
    const trimmed = title.trim()
    if (!trimmed) return
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, title: trimmed } : todo)))
  }, [])

  const setPriority = useCallback((id: string, priority: TodoPriority) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, priority } : todo)))
  }, [])

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed))
  }, [])

  const toggleAll = useCallback((completed: boolean) => {
    setTodos((prev) => prev.map((todo) => ({ ...todo, completed })))
  }, [])

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    setPriority,
    clearCompleted,
    toggleAll,
  }
}
