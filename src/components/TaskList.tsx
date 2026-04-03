import type { Task } from '../tasks/taskTypes'

type TaskListProps = {
  completedCount: number
  onDeleteTask: (taskId: string) => void
  onToggleTask: (taskId: string) => void
  tasks: Task[]
}

function TaskList({
  completedCount,
  onDeleteTask,
  onToggleTask,
  tasks,
}: TaskListProps) {
  return (
    <section aria-live="polite" className="task-panel">
      <p className="summary">
        {tasks.length} total, {completedCount} completed
      </p>
      {tasks.length === 0 ? (
        <p className="empty-state">No tasks yet.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <label className="task-row">
                <input
                  type="checkbox"
                  checked={task.completed}
                  aria-label={`Mark ${task.title} complete`}
                  onChange={() => {
                    onToggleTask(task.id)
                  }}
                />
                <span
                  className={
                    task.completed ? 'task-title task-title-complete' : 'task-title'
                  }
                >
                  {task.title}
                </span>
              </label>
              <button
                type="button"
                className="task-delete"
                aria-label={`Delete ${task.title}`}
                onClick={() => {
                  onDeleteTask(task.id)
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default TaskList
