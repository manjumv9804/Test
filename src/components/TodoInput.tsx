import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'
import type { TodoPriority } from '../types/todo'

interface TodoInputProps {
  onAdd: (title: string, priority: TodoPriority) => void
}

const PRIORITIES: { value: TodoPriority; label: string; dot: string }[] = [
  { value: 'low', label: 'Low', dot: 'bg-sky-400' },
  { value: 'medium', label: 'Medium', dot: 'bg-amber-400' },
  { value: 'high', label: 'High', dot: 'bg-rose-500' },
]

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<TodoPriority>('medium')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    onAdd(title, priority)
    setTitle('')
    setPriority('medium')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-2 sm:gap-3 bg-white/80 backdrop-blur rounded-xl shadow-sm border border-slate-200 p-3 sm:p-4"
    >
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        aria-label="New todo title"
        className="flex-1 min-w-0 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm sm:text-base text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
      />

      <div className="flex gap-2">
        <label className="sr-only" htmlFor="priority-select">
          Priority
        </label>
        <select
          id="priority-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value as TodoPriority)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        >
          {PRIORITIES.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>

        <button
          type="submit"
          disabled={!title.trim()}
          className="flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-purple-700 hover:to-fuchsia-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Add</span>
        </button>
      </div>
    </form>
  )
}
