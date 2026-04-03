import { describe, expect, it } from 'vitest'
import { addTask, deleteTask, getCompletedTaskCount, toggleTask } from './taskState'
import type { Task } from './taskTypes'

describe('taskState', () => {
  it('adds a trimmed task to the top of the list', () => {
    const existingTasks: Task[] = [
      { id: '1', title: 'Existing task', completed: false },
    ]

    const result = addTask(existingTasks, '  New task  ')

    expect(result.errorMessage).toBe('')
    expect(result.nextTasks).toHaveLength(2)
    expect(result.nextTasks[0]).toMatchObject({
      title: 'New task',
      completed: false,
    })
    expect(result.nextTasks[1]).toEqual(existingTasks[0])
  })

  it('rejects an empty title without mutating the task list', () => {
    const existingTasks: Task[] = [
      { id: '1', title: 'Existing task', completed: false },
    ]

    const result = addTask(existingTasks, '   ')

    expect(result.errorMessage).toMatch(/task title is required/i)
    expect(result.nextTasks).toEqual(existingTasks)
  })

  it('toggles and deletes tasks by id', () => {
    const existingTasks: Task[] = [
      { id: '1', title: 'First task', completed: false },
      { id: '2', title: 'Second task', completed: false },
    ]

    const toggledTasks = toggleTask(existingTasks, '2')

    expect(toggledTasks[1].completed).toBe(true)
    expect(getCompletedTaskCount(toggledTasks)).toBe(1)

    expect(deleteTask(toggledTasks, '1')).toEqual([
      { id: '2', title: 'Second task', completed: true },
    ])
  })
})
