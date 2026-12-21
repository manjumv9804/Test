export type TodoFilter = 'all' | 'active' | 'completed'

export type TodoPriority = 'low' | 'medium' | 'high'

export interface Todo {
  id: string
  title: string
  completed: boolean
  priority: TodoPriority
  createdAt: number
}
