import { ClipboardList } from 'lucide-react'
import type { Todo, TodoPriority } from '../types/todo'
import TodoItem from './TodoItem'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, title: string) => void
  onPriorityChange: (id: string, priority: TodoPriority) => void
  emptyMessage: string
}

export default function TodoList({
  todos,
  onToggle,
  onDelete,
  onEdit,
  onPriorityChange,
  emptyMessage,
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-300 bg-white/60 py-12 text-center">
        <ClipboardList className="h-10 w-10 text-slate-300" />
        <p className="text-sm text-slate-400">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          onPriorityChange={onPriorityChange}
        />
      ))}
    </ul>
  )
}
