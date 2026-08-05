import { useMemo, useRef, useState } from 'react'

const initialTasks = [
  { id: 1, text: 'Sketch out the weekly plan', completed: true },
  { id: 2, text: 'Pick up groceries', completed: false },
  { id: 3, text: 'Send the project update', completed: false },
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [draft, setDraft] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState('')
  const inputRef = useRef(null)

  const remaining = useMemo(
    () => tasks.filter((task) => !task.completed).length,
    [tasks],
  )

  function addTask(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return

    setTasks((current) => [
      ...current,
      { id: crypto.randomUUID(), text, completed: false },
    ])
    setDraft('')
    inputRef.current?.focus()
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function removeTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  function startEditing(task) {
    setEditingId(task.id)
    setEditingText(task.text)
  }

  function saveEdit(id) {
    const text = editingText.trim()
    if (text) {
      setTasks((current) =>
        current.map((task) => (task.id === id ? { ...task, text } : task)),
      )
    }
    setEditingId(null)
  }

  return (
    <main className="page-shell">
      <section className="todo-card" aria-labelledby="app-title">
        <header className="card-header">
          <div>
            <p className="eyebrow">A little less to hold in your head</p>
            <h1 id="app-title">Tidy tasks</h1>
          </div>
          <div className="sun" aria-hidden="true">☼</div>
        </header>

        <form className="add-task" onSubmit={addTask}>
          <label className="sr-only" htmlFor="new-task">New task</label>
          <input
            ref={inputRef}
            id="new-task"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="What needs doing?"
            autoComplete="off"
          />
          <button type="submit" aria-label="Add task">Add</button>
        </form>

        <div className="task-summary">
          <span>{remaining === 1 ? '1 task left' : `${remaining} tasks left`}</span>
          <span>{tasks.length} total</span>
        </div>

        <ul className="task-list" aria-label="Tasks">
          {tasks.map((task) => (
            <li className={`task ${task.completed ? 'is-complete' : ''}`} key={task.id}>
              <button
                className="check"
                type="button"
                aria-label={`Mark ${task.text} as ${task.completed ? 'incomplete' : 'complete'}`}
                onClick={() => toggleTask(task.id)}
              >
                {task.completed && '✓'}
              </button>

              {editingId === task.id ? (
                <input
                  className="edit-input"
                  value={editingText}
                  onChange={(event) => setEditingText(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') saveEdit(task.id)
                    if (event.key === 'Escape') setEditingId(null)
                  }}
                  onBlur={() => saveEdit(task.id)}
                  autoFocus
                  aria-label="Edit task"
                />
              ) : (
                <span className="task-text">{task.text}</span>
              )}

              <div className="task-actions">
                {editingId === task.id ? (
                  <button className="text-button" type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => saveEdit(task.id)}>Save</button>
                ) : (
                  <button className="icon-button" type="button" onClick={() => startEditing(task)} aria-label={`Edit ${task.text}`}>✎</button>
                )}
                <button className="icon-button remove" type="button" onClick={() => removeTask(task.id)} aria-label={`Remove ${task.text}`}>×</button>
              </div>
            </li>
          ))}
        </ul>

        {tasks.length === 0 && <p className="empty-state">Your list is clear. Nicely done.</p>}
      </section>
    </main>
  )
}

export default App
