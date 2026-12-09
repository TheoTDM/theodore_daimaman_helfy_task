const express = require('express');
const validateTask = require('../middleware/validateTask');

const router = express.Router();

// array db
const tasks = [];

// counter for new ids (only goes up)
let nextId = 1;

const findTask = (id) => tasks.find((task) => task.id === Number(id));

// GET /api/tasks - Get all tasks
router.get('/', (req, res) => {
  res.json(tasks);
});

// POST /api/tasks - Create a new task
router.post('/', validateTask, (req, res) => {
  const { title, description, priority } = req.body;

  const task = {
    id: nextId++, 
    title,
    description: description || '', 
    completed: false,
    createdAt: new Date(), 
    priority: priority || 'medium',
  };

  tasks.push(task);
 
  res.status(201).json(task);
});

// PUT /api/tasks/:id - Update a task
router.put('/:id', validateTask, (req, res) => {
  const task = findTask(req.params.id);
  
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const { title, description, priority, completed } = req.body;

  task.title = title;
  task.description = description || '';
  task.priority = priority || 'medium';
  if (completed !== undefined) {
    task.completed = completed;
  }

  res.json(task);
});

// DELETE /api/tasks/:id - Delete a task
router.delete('/:id', (req, res) => {
  const index = tasks.findIndex((task) => task.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks.splice(index, 1); 
  
  res.status(204).end();
});

// PATCH /api/tasks/:id/toggle - Toggle task completion status
router.patch('/:id/toggle', (req, res) => {
  const task = findTask(req.params.id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  task.completed = !task.completed;
  res.json(task);
});


module.exports = router;
