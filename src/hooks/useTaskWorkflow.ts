import { useEffect, useMemo, useRef, useState } from 'react'
import type { RefObject } from 'react'
import {
  addTask,
  deleteTask as deleteTaskFromState,
  getCompletedTaskCount,
  toggleTask as toggleTaskInState,
} from '../tasks/taskState'
import { loadTasks, saveTasks } from '../tasks/taskStorage'
import type { Task } from '../tasks/taskTypes'

type UseTaskWorkflowResult = {
  state: {
    title: string
    errorMessage: string
    tasks: Task[]
    completedCount: number
  }
  actions: {
    changeTitle: (nextTitle: string) => void
    submit: () => boolean
    toggleTask: (taskId: string) => void
    deleteTask: (taskId: string) => void
  }
  refs: {
    titleInputRef: RefObject<HTMLInputElement | null>
  }
}

export const useTaskWorkflow = (): UseTaskWorkflowResult => {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks())
  const [title, setTitle] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const titleInputRef = useRef<HTMLInputElement>(null)

  const completedCount = useMemo(() => getCompletedTaskCount(tasks), [tasks])

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const changeTitle = (nextTitle: string) => {
    setTitle(nextTitle)

    if (errorMessage) {
      setErrorMessage('')
    }
  }

  const submit = () => {
    const result = addTask(tasks, title)

    if (result.errorMessage) {
      setErrorMessage(result.errorMessage)
      return false
    }

    setTasks(result.nextTasks)
    setTitle('')
    setErrorMessage('')
    titleInputRef.current?.focus()
    return true
  }

  const toggleTask = (taskId: string) => {
    setTasks((currentTasks) => toggleTaskInState(currentTasks, taskId))
  }

  const deleteTask = (taskId: string) => {
    setTasks((currentTasks) => deleteTaskFromState(currentTasks, taskId))
  }

  return {
    state: {
      title,
      errorMessage,
      tasks,
      completedCount,
    },
    actions: {
      changeTitle,
      submit,
      toggleTask,
      deleteTask,
    },
    refs: {
      titleInputRef,
    },
  }
}
