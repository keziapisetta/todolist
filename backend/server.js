// Import Express and CORS
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const fs = require('fs');
const yaml = require('yaml');

// Initialize Express app
const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Enable CORS to allow frontend to communicate with backend
app.use(cors());

// Load Swagger YAML file
const swaggerFile = fs.readFileSync('./swagger.yaml', 'utf8');
const swaggerDoc = yaml.parse(swaggerFile);

// Setup Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc, {
  swaggerOptions: {
    url: '/swagger.json'
  }
}));

// Serve swagger.json for external tools
app.get('/swagger.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(swaggerDoc, null, 2));
});

// In-memory array to store tasks
let tasks = [];

// Variable to track the next ID
let nextId = 1;

// ============================================
// GET /tasks - Retrieve all tasks
// ============================================
app.get('/tasks', (req, res) => {
  // Return all tasks as JSON with status 200
  res.status(200).json(tasks);
});

// ============================================
// POST /tasks - Create a new task
// ============================================
app.post('/tasks', (req, res) => {
  // Extract the title from request body
  const { title } = req.body;

  // Validate: title must be provided and not empty
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }

  // Create a new task object
  const newTask = {
    id: nextId,
    title: title.trim(),
    completed: false
  };

  // Add task to the array
  tasks.push(newTask);

  // Increment ID for next task
  nextId++;

  // Return the created task with status 201 (Created)
  res.status(201).json(newTask);
});

// ============================================
// PUT /tasks/:id - Update a task
// ============================================
app.put('/tasks/:id', (req, res) => {
  // Extract ID from URL parameter
  const id = parseInt(req.params.id);

  // Extract title and completed from request body
  const { title, completed } = req.body;

  // Find the task with the given ID
  const task = tasks.find(t => t.id === id);

  // If task not found, return 404
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  // Update title if provided
  if (title !== undefined) {
    task.title = title.trim();
  }

  // Update completed status if provided
  if (completed !== undefined) {
    task.completed = completed;
  }

  // Return the updated task with status 200
  res.status(200).json(task);
});

// ============================================
// DELETE /tasks/:id - Delete a task
// ============================================
app.delete('/tasks/:id', (req, res) => {
  // Extract ID from URL parameter
  const id = parseInt(req.params.id);

  // Find the index of the task with the given ID
  const index = tasks.findIndex(t => t.id === id);

  // If task not found, return 404
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  // Remove the task from array
  tasks.splice(index, 1);

  // Return success message with status 200
  res.status(200).json({ message: 'Task deleted successfully' });
});

// ============================================
// Start the server
// ============================================
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  console.log('📝 To-Do List API is ready for use!');
  console.log('📖 Swagger documentation: http://localhost:${PORT}/api-docs');
});
