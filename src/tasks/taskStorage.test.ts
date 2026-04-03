import { beforeEach, describe, expect, it } from 'vitest'
import { loadTasks, saveTasks, TASK_STORAGE_KEY } from './taskStorage'

describe('taskStorage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('saves and loads tasks from local storage', () => {
    const tasks = [{ id: '1', title: 'Buy milk', completed: false }]

    saveTasks(tasks)

    expect(loadTasks()).toEqual(tasks)
  })

  it('returns an empty array when local storage contains invalid data', () => {
    window.localStorage.setItem(TASK_STORAGE_KEY, '{not-json')

    expect(loadTasks()).toEqual([])
  })

  it('filters out malformed task entries', () => {
    window.localStorage.setItem(
      TASK_STORAGE_KEY,
      JSON.stringify([
        { id: '1', title: 'Buy milk', completed: false },
        { nope: true },
      ]),
    )

    expect(loadTasks()).toEqual([
      { id: '1', title: 'Buy milk', completed: false },
    ])
  })
})
