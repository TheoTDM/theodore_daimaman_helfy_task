import { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import { getTasks, createTask, updateTask, deleteTask, toggleTask } from './services/taskService';
import './styles/App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  const replaceTask = (updated) => {
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  };

  const openCreateForm = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  // errors are thrown back to TaskForm so it can show them
  const handleSave = async (data) => {
    if (editingTask) {
      replaceTask(await updateTask(editingTask.id, data));
    } else {
      const created = await createTask(data);
      setTasks((prev) => [...prev, created]);
    }
    setFormOpen(false);
  };

  const handleToggle = async (task) => {
    setError('');
    try {
      replaceTask(await toggleTask(task.id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;

    setError('');
    try {
      await deleteTask(task.id);
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <button className="add-button" onClick={openCreateForm}>
          + Add task
        </button>
      </header>

      <TaskFilter filter={filter} onChange={setFilter} />

      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        // key makes the carousel start from the beginning when the filter changes
        <TaskList
          key={filter}
          tasks={filteredTasks}
          onEdit={openEditForm}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      )}

      {formOpen && (
        <TaskForm task={editingTask} onSave={handleSave} onCancel={() => setFormOpen(false)} />
      )}
    </div>
  );
}

export default App;
