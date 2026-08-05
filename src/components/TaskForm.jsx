function TaskForm({ draft, dueDate, inputRef, onDraftChange, onDueDateChange, onSubmit }) {
  return (
    <form className="add-task" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="new-task">New task</label>
      <input
        ref={inputRef}
        id="new-task"
        value={draft}
        onChange={(event) => onDraftChange(event.target.value)}
        placeholder="What needs doing?"
        autoComplete="off"
      />
      <label className="sr-only" htmlFor="new-task-due-date">Optional due date</label>
      <input
        className="date-input"
        id="new-task-due-date"
        type="date"
        value={dueDate}
        onChange={(event) => onDueDateChange(event.target.value)}
      />
      <button type="submit" aria-label="Add task">Add</button>
    </form>
  )
}

export default TaskForm
