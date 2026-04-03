import type { FormEvent } from 'react'
import TaskComposer from './components/TaskComposer'
import TaskList from './components/TaskList'
import { useTaskWorkflow } from './hooks/useTaskWorkflow'

function App() {
  const { state, actions, refs } = useTaskWorkflow()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    actions.submit()
  }

  return (
    <main className="app-shell">
      <section className="app-card" aria-labelledby="app-title">
        <header className="app-header">
          <p className="eyebrow">School Assignment</p>
          <h1 id="app-title">To-Do Proof of Concept</h1>
          <p className="intro">
            Capture tasks, track progress, and keep the experience intentionally
            simple.
          </p>
        </header>

        <TaskComposer
          errorMessage={state.errorMessage}
          onSubmit={handleSubmit}
          onTitleChange={actions.changeTitle}
          title={state.title}
          titleInputRef={refs.titleInputRef}
        />

        <TaskList
          completedCount={state.completedCount}
          onDeleteTask={actions.deleteTask}
          onToggleTask={actions.toggleTask}
          tasks={state.tasks}
        />
      </section>
    </main>
  )
}

export default App
