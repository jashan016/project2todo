import type { Task } from './taskTypes'

const createTaskId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `task-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export const addTask = (tasks: Task[], rawTitle: string) => {
  const title = rawTitle.trim()

  if (!title) {
    return {
      nextTasks: tasks,
      errorMessage: 'Task title is required.',
    }
  }

  return {
    nextTasks: [
      {
        id: createTaskId(),
        title,
        completed: false,
      },
      ...tasks,
    ],
    errorMessage: '',
  }
}

export const toggleTask = (tasks: Task[], taskId: string) =>
  tasks.map((task) =>
    task.id === taskId ? { ...task, completed: !task.completed } : task,
  )

export const deleteTask = (tasks: Task[], taskId: string) =>
  tasks.filter((task) => task.id !== taskId)

export const getCompletedTaskCount = (tasks: Task[]) =>
  tasks.filter((task) => task.completed).length
