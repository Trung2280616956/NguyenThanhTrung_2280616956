const { createServer } = require('./bai8_1_basic_http_server');

/**
 * Bài 8.3: REST API Server Implementation
 */

const app = createServer();

// In-memory Database
let tasks = [
  { id: 1, title: 'Học Node.js', completed: false },
  { id: 2, title: 'Viết HTTP Server', completed: true }
];

// Helper validate
const validateTask = (task) => {
  if (!task.title || typeof task.title !== 'string') return 'Title is required';
  return null;
};

// 1. GET /api/tasks
app.get('/api/tasks', (req, res) => {
  res.status(200).json(tasks);
});

// 2. GET /api/tasks/search (Đặt trước /:id để tránh bị match nhầm vào id="search")
// Query: /api/tasks/search?q=Node
app.get('/api/tasks/search', (req, res) => {
  const query = req.query.q?.toLowerCase() || '';
  const results = tasks.filter(t => t.title.toLowerCase().includes(query));
  res.status(200).json(results);
});

// 3. GET /api/tasks/:id
app.get('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }
  res.status(200).json(task);
});

// 4. POST /api/tasks
app.post('/api/tasks', (req, res) => {
  const error = validateTask(req.body);
  if (error) {
    return res.status(400).json({ message: error });
  }

  const newTask = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    title: req.body.title,
    completed: false
  };
  
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// 5. PUT /api/tasks/:id
app.put('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }

  // Update fields
  if (req.body.title) tasks[index].title = req.body.title;
  if (req.body.completed !== undefined) tasks[index].completed = req.body.completed;

  res.status(200).json(tasks[index]);
});

// 6. DELETE /api/tasks/:id
app.delete('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = tasks.length;
  tasks = tasks.filter(t => t.id !== id);

  if (tasks.length === initialLength) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.status(200).json({ message: 'Task deleted' });
});

// Export app để dùng cho unit test (không listen trực tiếp ở đây để tránh conflict port khi test)
module.exports = app;

// Nếu chạy trực tiếp file này: node src/bai8_3...
if (require.main === module) {
  app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
  });
}