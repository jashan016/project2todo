import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the heading and empty state for a new user', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /to-do proof of concept/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/no tasks yet\./i)).toBeInTheDocument()
  })

  it('renders an accessible task input and add button', () => {
    render(<App />)

    expect(screen.getByLabelText(/task title/i)).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /add task/i }),
    ).toBeInTheDocument()
  })

  it('adds a valid task and hides the empty state', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.type(screen.getByLabelText(/task title/i), 'Buy milk')
    await user.click(screen.getByRole('button', { name: /add task/i }))

    expect(screen.getByText('Buy milk')).toBeInTheDocument()
    expect(screen.queryByText(/no tasks yet\./i)).not.toBeInTheDocument()
    expect(screen.getByText(/1 total, 0 completed/i)).toBeInTheDocument()
  })

  it('shows inline validation for an empty submission and clears it when typing resumes', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(screen.getByRole('button', { name: /add task/i }))

    expect(screen.getByRole('alert')).toHaveTextContent(/task title is required/i)

    await user.type(screen.getByLabelText(/task title/i), 'B')

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('trims the title and supports Enter submission', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.type(screen.getByLabelText(/task title/i), '  Buy milk  {enter}')

    expect(screen.getByText('Buy milk')).toBeInTheDocument()
    expect(screen.getByLabelText(/task title/i)).toHaveValue('')
  })

  it('allows duplicate titles and places the newest task first', async () => {
    const user = userEvent.setup()

    render(<App />)

    const input = screen.getByLabelText(/task title/i)

    await user.type(input, 'Read chapter 1')
    await user.click(screen.getByRole('button', { name: /add task/i }))
    await user.type(input, 'Read chapter 1')
    await user.click(screen.getByRole('button', { name: /add task/i }))

    const renderedTasks = screen.getAllByRole('listitem')

    expect(renderedTasks).toHaveLength(2)
    expect(renderedTasks[0]).toHaveTextContent('Read chapter 1')
    expect(renderedTasks[1]).toHaveTextContent('Read chapter 1')
  })

  it('toggles a task complete and updates the summary', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.type(screen.getByLabelText(/task title/i), 'Buy milk')
    await user.click(screen.getByRole('button', { name: /add task/i }))

    await user.click(screen.getByRole('checkbox', { name: /mark buy milk complete/i }))

    expect(screen.getByText('Buy milk')).toHaveClass('task-title-complete')
    expect(screen.getByText(/1 total, 1 completed/i)).toBeInTheDocument()
  })

  it('deletes a task immediately from its row action', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.type(screen.getByLabelText(/task title/i), 'Buy milk')
    await user.click(screen.getByRole('button', { name: /add task/i }))

    await user.click(screen.getByRole('button', { name: /delete buy milk/i }))

    expect(screen.queryByText('Buy milk')).not.toBeInTheDocument()
    expect(screen.getByText(/0 total, 0 completed/i)).toBeInTheDocument()
    expect(screen.getByText(/no tasks yet\./i)).toBeInTheDocument()
  })

  it('persists tasks across a fresh app render', async () => {
    const user = userEvent.setup()

    const firstRender = render(<App />)

    await user.type(screen.getByLabelText(/task title/i), 'Buy milk')
    await user.click(screen.getByRole('button', { name: /add task/i }))

    firstRender.unmount()

    render(<App />)

    expect(screen.getByText('Buy milk')).toBeInTheDocument()
    expect(screen.getByText(/1 total, 0 completed/i)).toBeInTheDocument()
  })

  it('falls back to an empty list when stored data is corrupted', () => {
    window.localStorage.setItem('project2todo.tasks', 'not valid json')

    render(<App />)

    expect(screen.getByText(/no tasks yet\./i)).toBeInTheDocument()
    expect(screen.getByText(/0 total, 0 completed/i)).toBeInTheDocument()
  })
})
