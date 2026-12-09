import { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import { getTasks, createTask, updateTask } from './services/taskService';
import './styles/App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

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
      const updated = await updateTask(editingTask.id, data);
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } else {
      const created = await createTask(data);
      setTasks((prev) => [...prev, created]);
    }
    setFormOpen(false);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <button className="add-button" onClick={openCreateForm}>
          + Add task
        </button>
      </header>

      {loading && <p>Loading tasks...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <TaskList tasks={tasks} onEdit={openEditForm} />}

      {formOpen && (
        <TaskForm task={editingTask} onSave={handleSave} onCancel={() => setFormOpen(false)} />
      )}
    </div>
  );
}

export default App;
