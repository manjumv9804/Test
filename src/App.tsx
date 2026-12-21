import { useMemo, useState } from 'react'
import { ListChecks } from 'lucide-react'
import { useTodos } from './hooks/useTodos'
import type { TodoFilter } from './types/todo'
import TodoInput from './components/TodoInput'
import FilterBar from './components/FilterBar'
import TodoList from './components/TodoList'

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, setPriority, clearCompleted, toggleAll } =
    useTodos()
  const [filter, setFilter] = useState<TodoFilter>('all')

  const activeCount = useMemo(() => todos.filter((t) => !t.completed).length, [todos])
  const completedCount = todos.length - activeCount

  const visibleTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((t) => !t.completed)
      case 'completed':
        return todos.filter((t) => t.completed)
      default:
        return todos
    }
  }, [todos, filter])

  const emptyMessage =
    todos.length === 0
      ? 'No tasks yet. Add your first one above!'
      : filter === 'active'
        ? 'No active tasks. Nice work!'
        : filter === 'completed'
          ? 'Nothing completed yet.'
          : 'No tasks match this filter.'

  return (
    <div className="min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <header className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 shadow-sm border border-slate-200">
            <ListChecks className="h-5 w-5 text-purple-600" />
            <span className="text-sm font-semibold text-slate-600">Daily Planner</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            My <span className="icon-gradient-purple">Todo</span> List
          </h1>
          <p className="text-sm sm:text-base text-slate-500">
            Stay organized, one task at a time.
          </p>
        </header>

        <TodoInput onAdd={addTodo} />

        {todos.length > 0 && (
          <FilterBar
            filter={filter}
            onChange={setFilter}
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
        )}

        <TodoList
          todos={visibleTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
          onPriorityChange={setPriority}
          emptyMessage={emptyMessage}
        />

        {todos.length > 1 && (
          <div className="flex justify-center gap-4 text-xs sm:text-sm text-slate-400">
            <button
              type="button"
              onClick={() => toggleAll(true)}
              className="transition hover:text-purple-600"
            >
              Mark all complete
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => toggleAll(false)}
              className="transition hover:text-purple-600"
            >
              Mark all active
            </button>
          </div>
        )}

        <div className="flex justify-center">
          <p className="text-xs sm:text-sm font-bold px-2 sm:px-3 py-1 rounded-md shadow-lg border-l-4 border-purple-light animate-pulse">
            <span className="icon-gradient-purple">✨ Built by HCL Mosaic Vibe Studio</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
