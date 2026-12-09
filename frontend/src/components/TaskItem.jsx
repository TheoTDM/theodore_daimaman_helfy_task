import '../styles/TaskItem.css';

function TaskItem({ task }) {
  const createdAt = new Date(task.createdAt).toLocaleDateString();

  return (
    <div className={`task-item priority-${task.priority} ${task.completed ? 'completed' : ''}`}>
      <div className="task-item-header">
        <span className="priority-badge">{task.priority}</span>
        <span className="task-date">{createdAt}</span>
      </div>

      <h3 className="task-title">{task.title}</h3>
      {task.description && <p className="task-description">{task.description}</p>}

      <span className="task-status">{task.completed ? 'Completed' : 'Pending'}</span>
    </div>
  );
}

export default TaskItem;
