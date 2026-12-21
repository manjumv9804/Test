import clsx from 'clsx'
import type { TodoFilter } from '../types/todo'

interface FilterBarProps {
  filter: TodoFilter
  onChange: (filter: TodoFilter) => void
  activeCount: number
  completedCount: number
  onClearCompleted: () => void
}

const FILTERS: { value: TodoFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

export default function FilterBar({
  filter,
  onChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-slate-200 bg-white/80 backdrop-blur px-3 sm:px-4 py-3">
      <p className="text-xs sm:text-sm text-slate-500">
        <span className="font-semibold text-slate-700">{activeCount}</span>{' '}
        {activeCount === 1 ? 'task' : 'tasks'} left
      </p>

      <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => onChange(f.value)}
            className={clsx(
              'rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition',
              filter === f.value
                ? 'bg-white text-purple-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-700',
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onClearCompleted}
        disabled={completedCount === 0}
        className="text-xs sm:text-sm font-medium text-slate-500 transition hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-slate-500 text-left sm:text-right"
      >
        Clear completed ({completedCount})
      </button>
    </div>
  )
}
