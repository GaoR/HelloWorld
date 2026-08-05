import { formatDueDate, isOverdue } from '../utils/dates.js'

function TaskItem({ task, editing, editingText, editingDueDate, onToggle, onRemove, onStartEditing, onEditingTextChange, onEditingDueDateChange, onSaveEdit, onCancelEdit }) {
  const overdue = isOverdue(task)

  return (
    <li className={`task ${task.completed ? 'is-complete' : ''} ${overdue ? 'is-overdue' : ''}`}>
      <button
        className="check"
        type="button"
        aria-label={`Mark ${task.text} as ${task.completed ? 'incomplete' : 'complete'}`}
        onClick={() => onToggle(task.id)}
      >
        {task.completed && '✓'}
      </button>

      {editing ? (
        <div className="task-content edit-content">
          <input
            className="edit-input"
            value={editingText}
            onChange={(event) => onEditingTextChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') onSaveEdit(task.id)
              if (event.key === 'Escape') onCancelEdit()
            }}
            autoFocus
            aria-label="Edit task"
          />
          <label className="sr-only" htmlFor={`due-date-${task.id}`}>Due date</label>
          <input
            className="edit-date-input"
            id={`due-date-${task.id}`}
            type="date"
            value={editingDueDate}
            onChange={(event) => onEditingDueDateChange(event.target.value)}
          />
        </div>
      ) : (
        <div className="task-content">
          <span className="task-text">{task.text}</span>
          {task.dueDate && (
            <span className="due-date">
              {overdue ? 'Overdue · ' : 'Due · '}{formatDueDate(task.dueDate)}
            </span>
          )}
        </div>
      )}

      <div className="task-actions">
        {editing ? (
          <button className="text-button" type="button" onClick={() => onSaveEdit(task.id)}>Save</button>
        ) : (
          <button className="icon-button" type="button" onClick={() => onStartEditing(task)} aria-label={`Edit ${task.text}`}>✎</button>
        )}
        <button className="icon-button remove" type="button" onClick={() => onRemove(task.id)} aria-label={`Remove ${task.text}`}>×</button>
      </div>
    </li>
  )
}

export default TaskItem
