import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Check, Pencil, Trash2, X } from 'lucide-react'
import clsx from 'clsx'
import type { Todo, TodoPriority } from '../types/todo'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, title: string) => void
  onPriorityChange: (id: string, priority: TodoPriority) => void
}

const PRIORITY_STYLES: Record<TodoPriority, { label: string; className: string }> = {
  low: { label: 'Low', className: 'bg-sky-50 text-sky-600 border-sky-200' },
  medium: { label: 'Medium', className: 'bg-amber-50 text-amber-600 border-amber-200' },
  high: { label: 'High', className: 'bg-rose-50 text-rose-600 border-rose-200' },
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit, onPriorityChange }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [isEditing])

  function commitEdit() {
    if (draft.trim()) {
      onEdit(todo.id, draft)
      setIsEditing(false)
    } else {
      setDraft(todo.title)
      setIsEditing(false)
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') commitEdit()
    if (e.key === 'Escape') {
      setDraft(todo.title)
      setIsEditing(false)
    }
  }

  const priorityStyle = PRIORITY_STYLES[todo.priority]

  return (
    <li
      className={clsx(
        'group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm transition animate-fade-in hover:shadow-md',
        todo.completed && 'bg-slate-50/70',
      )}
    >
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark as not completed' : 'Mark as completed'}
        className={clsx(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition',
          todo.completed
            ? 'border-purple-600 bg-purple-600 text-white'
            : 'border-slate-300 text-transparent hover:border-purple-400',
        )}
      >
        <Check className="h-4 w-4" />
      </button>

      <div className="min-w-0 flex-1">
        {isEditing ? (
          <input
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={handleKeyDown}
            className="w-full rounded-md border border-purple-300 px-2 py-1 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        ) : (
          <p
            className={clsx(
              'truncate text-sm sm:text-base text-slate-800 transition',
              todo.completed && 'text-slate-400 line-through',
            )}
            title={todo.title}
          >
            {todo.title}
          </p>
        )}
        <div className="mt-1 flex items-center gap-2">
          <select
            value={todo.priority}
            onChange={(e) => onPriorityChange(todo.id, e.target.value as TodoPriority)}
            className={clsx(
              'rounded-full border px-2 py-0.5 text-[11px] font-medium focus:outline-none focus:ring-1 focus:ring-purple-500',
              priorityStyle.className,
            )}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1 opacity-70 transition group-hover:opacity-100">
        {isEditing ? (
          <>
            <button
              type="button"
              onClick={commitEdit}
              aria-label="Save edit"
              className="rounded-md p-2 text-emerald-600 hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              <Check className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(todo.title)
                setIsEditing(false)
              }}
              aria-label="Cancel edit"
              className="rounded-md p-2 text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              <X className="h-4 w-4" />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              aria-label="Edit todo"
              className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(todo.id)}
              aria-label="Delete todo"
              className="rounded-md p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-400"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    </li>
  )
}
