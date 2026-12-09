const API_URL = 'http://localhost:4000/api/tasks';


// helper function to sends the request: returns the parsed JSON or throws an error
async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options, 
    });
  } catch {
    throw new Error('Could not connect to the server');
  }

  if (response.status === 204) {
    return null;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }
  return data;
}

// GET /api/tasks -> array of tasks
export const getTasks = () => request(API_URL);

// POST /api/tasks -> the created task 
export const createTask = (task) =>
  request(API_URL, { method: 'POST', body: JSON.stringify(task) });

// PUT /api/tasks/:id -> the updated task
export const updateTask = (id, task) =>
  request(`${API_URL}/${id}`, { method: 'PUT', body: JSON.stringify(task) });

// DELETE /api/tasks/:id -> null
export const deleteTask = (id) => request(`${API_URL}/${id}`, { method: 'DELETE' });

// PATCH /api/tasks/:id/toggle -> the task with completed true/false
export const toggleTask = (id) => request(`${API_URL}/${id}/toggle`, { method: 'PATCH' });
