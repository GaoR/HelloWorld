import TaskItem from './TaskItem.jsx'

function TaskList({ tasks, editingId, editingText, editingDueDate, onToggle, onRemove, onStartEditing, onEditingTextChange, onEditingDueDateChange, onSaveEdit, onCancelEdit }) {
  return (
    <ul className="task-list" aria-label="Tasks">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          editing={editingId === task.id}
          editingText={editingText}
          editingDueDate={editingDueDate}
          onToggle={onToggle}
          onRemove={onRemove}
          onStartEditing={onStartEditing}
          onEditingTextChange={onEditingTextChange}
          onEditingDueDateChange={onEditingDueDateChange}
          onSaveEdit={onSaveEdit}
          onCancelEdit={onCancelEdit}
        />
      ))}
    </ul>
  )
}

export default TaskList
