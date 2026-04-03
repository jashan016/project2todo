import type { FormEvent, RefObject } from 'react'

type TaskComposerProps = {
  errorMessage: string
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onTitleChange: (nextTitle: string) => void
  title: string
  titleInputRef: RefObject<HTMLInputElement | null>
}

function TaskComposer({
  errorMessage,
  onSubmit,
  onTitleChange,
  title,
  titleInputRef,
}: TaskComposerProps) {
  return (
    <form className="task-form" onSubmit={onSubmit}>
      <label htmlFor="task-title">Task title</label>
      <div className="task-form-row">
        <input
          id="task-title"
          ref={titleInputRef}
          name="taskTitle"
          type="text"
          placeholder="Enter a task"
          value={title}
          onChange={(event) => {
            onTitleChange(event.target.value)
          }}
        />
        <button type="submit">Add task</button>
      </div>
      {errorMessage ? (
        <p className="form-error" role="alert">
          {errorMessage}
        </p>
      ) : null}
    </form>
  )
}

export default TaskComposer
