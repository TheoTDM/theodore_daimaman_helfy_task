const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('task manager API is running');
});

app.use('/api/tasks', taskRoutes);

app.listen(PORT, () => {
  console.log(`server running on: http://localhost:${PORT}`);
});
