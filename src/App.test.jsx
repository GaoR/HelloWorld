import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'

describe('Tidy tasks', () => {
  it('adds a task with an optional due date', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText('New task'), 'Book dentist appointment')
    fireEvent.change(screen.getByLabelText('Optional due date'), { target: { value: '2026-08-12' } })
    await user.click(screen.getByRole('button', { name: 'Add task' }))

    expect(screen.getByText('Book dentist appointment')).toBeInTheDocument()
    expect(screen.getByText('Due · Aug 12, 2026')).toBeInTheDocument()
    expect(screen.getByText('3 tasks left')).toBeInTheDocument()
  })

  it('does not add an empty task', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Add task' }))

    expect(screen.getByText('3 total')).toBeInTheDocument()
  })

  it('marks a task complete and updates the remaining count', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Mark Pick up groceries as complete' }))

    expect(screen.getByText('1 task left')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Mark Pick up groceries as incomplete' })).toBeInTheDocument()
  })

  it('edits a task title and its due date', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Edit Pick up groceries' }))
    await user.clear(screen.getByLabelText('Edit task'))
    await user.type(screen.getByLabelText('Edit task'), 'Buy vegetables')
    fireEvent.change(screen.getByLabelText('Due date'), { target: { value: '2026-08-10' } })
    await user.click(screen.getByRole('button', { name: 'Save' }))

    expect(screen.getByText('Buy vegetables')).toBeInTheDocument()
    expect(screen.getByText('Due · Aug 10, 2026')).toBeInTheDocument()
    expect(screen.queryByText('Pick up groceries')).not.toBeInTheDocument()
  })

  it('removes the final task and shows the empty-list message', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Remove Sketch out the weekly plan' }))
    await user.click(screen.getByRole('button', { name: 'Remove Pick up groceries' }))
    await user.click(screen.getByRole('button', { name: 'Remove Send the project update' }))

    expect(screen.getByText('Your list is clear. Nicely done.')).toBeInTheDocument()
    expect(screen.getByText('0 total')).toBeInTheDocument()
  })
})
