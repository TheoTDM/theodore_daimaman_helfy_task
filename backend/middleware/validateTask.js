const PRIORITIES = ['low', 'medium', 'high'];

const validateTask = (req, res, next) => {
  // req.body is undefined when request has no JSON body
  const { title, description, priority, completed } = req.body || {};

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  if (title.trim().length > 50) {
    return res.status(400).json({ error: 'Title can be up to 50 characters' });
  }
  if (description !== undefined && typeof description !== 'string') {
    return res.status(400).json({ error: 'Description must be a string' });
  }
  if (description && !description.trim()) {
    return res.status(400).json({ error: 'Description cannot be only spaces' });
  }
  if (description && description.length > 200) {
    return res.status(400).json({ error: 'Description can be up to 200 characters' });
  }
  if (priority !== undefined && !PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: 'Priority must be: low / medium / high' });
  }
  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'Completed must be true / false' });
  }

  req.body.title = title.trim();
  next();
};

module.exports = validateTask;
