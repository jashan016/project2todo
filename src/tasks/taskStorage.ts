import type { Task } from './taskTypes'

export const TASK_STORAGE_KEY = 'project2todo.tasks'

export const loadTasks = (): Task[] => {
  const rawValue = window.localStorage.getItem(TASK_STORAGE_KEY)

  if (!rawValue) {
    return []
  }

  try {
    const parsedValue = JSON.parse(rawValue)

    if (!Array.isArray(parsedValue)) {
      return []
    }

    return parsedValue.filter(
      (task): task is Task =>
        typeof task === 'object' &&
        task !== null &&
        typeof task.id === 'string' &&
        typeof task.title === 'string' &&
        typeof task.completed === 'boolean',
    )
  } catch {
    return []
  }
}

export const saveTasks = (tasks: Task[]) => {
  window.localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks))
}
