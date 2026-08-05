import { useMemo, useRef, useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'

const initialTasks = [
  { id: 1, text: 'Sketch out the weekly plan', completed: true, dueDate: '2026-08-03' },
  { id: 2, text: 'Pick up groceries', completed: false, dueDate: '2026-08-06' },
  { id: 3, text: 'Send the project update', completed: false },
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [draft, setDraft] = useState('')
  const [draftDueDate, setDraftDueDate] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState('')
  const [editingDueDate, setEditingDueDate] = useState('')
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
      { id: crypto.randomUUID(), text, completed: false, dueDate: draftDueDate },
    ])
    setDraft('')
    setDraftDueDate('')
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
    setEditingDueDate(task.dueDate ?? '')
  }

  function saveEdit(id) {
    const text = editingText.trim()
    if (text) {
      setTasks((current) =>
        current.map((task) => (task.id === id ? { ...task, text, dueDate: editingDueDate } : task)),
      )
    }
    setEditingId(null)
  }

  function cancelEdit() {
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

        <TaskForm
          draft={draft}
          dueDate={draftDueDate}
          inputRef={inputRef}
          onDraftChange={setDraft}
          onDueDateChange={setDraftDueDate}
          onSubmit={addTask}
        />

        <div className="task-summary">
          <span>{remaining === 1 ? '1 task left' : `${remaining} tasks left`}</span>
          <span>{tasks.length} total</span>
        </div>

        <TaskList
          tasks={tasks}
          editingId={editingId}
          editingText={editingText}
          editingDueDate={editingDueDate}
          onToggle={toggleTask}
          onRemove={removeTask}
          onStartEditing={startEditing}
          onEditingTextChange={setEditingText}
          onEditingDueDateChange={setEditingDueDate}
          onSaveEdit={saveEdit}
          onCancelEdit={cancelEdit}
        />

        {tasks.length === 0 && <p className="empty-state">Your list is clear. Nicely done.</p>}
      </section>
    </main>
  )
}

export default App
