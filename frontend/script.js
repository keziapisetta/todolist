// API base URL - change this if your backend is on a different URL
const API_URL = 'http://localhost:3000/tasks';

// Get HTML elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// ============================================
// Load tasks when page loads
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  console.log('📄 Page loaded. Fetching tasks from backend...');
  loadTasks();
});

// ============================================
// Add event listener to the "Add Task" button
// ============================================
addBtn.addEventListener('click', addTask);

// ============================================
// Add event listener to the input field for Enter key
// ============================================
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});

// ============================================
// Function: Load all tasks from the backend
// ============================================
async function loadTasks() {
  try {
    // Make GET request to fetch all tasks
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    // Parse JSON response
    const tasks = await response.json();
    console.log('✅ Tasks loaded:', tasks);

    // Update the UI with tasks
    renderTasks(tasks);
  } catch (error) {
    console.error('❌ Error loading tasks:', error);
    taskList.innerHTML = '<li class="error">Error loading tasks. Is the backend running?</li>';
  }
}

// ============================================
// Function: Add a new task
// ============================================
async function addTask() {
  // Get the task title from input field
  const title = taskInput.value.trim();

  // Validate: title must not be empty
  if (!title) {
    alert('Please enter a task title!');
    return;
  }

  try {
    // Make POST request to create a new task
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title })
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    // Parse JSON response
    const newTask = await response.json();
    console.log('✅ Task created:', newTask);

    // Clear the input field
    taskInput.value = '';
    taskInput.focus();

    // Reload tasks to display the new one
    loadTasks();
  } catch (error) {
    console.error('❌ Error adding task:', error);
    alert('Error adding task. Is the backend running?');
  }
}

// ============================================
// Function: Toggle task completed status
// ============================================
async function toggleTask(id, currentCompleted) {
  try {
    // Make PUT request to update the task
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ completed: !currentCompleted })
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    // Parse JSON response
    const updatedTask = await response.json();
    console.log('✅ Task updated:', updatedTask);

    // Reload tasks to reflect the change
    loadTasks();
  } catch (error) {
    console.error('❌ Error updating task:', error);
    alert('Error updating task. Is the backend running?');
  }
}

// ============================================
// Function: Delete a task
// ============================================
async function deleteTask(id) {
  // Confirm deletion
  if (!confirm('Are you sure you want to delete this task?')) {
    return;
  }

  try {
    // Make DELETE request to remove the task
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    // Parse JSON response
    const result = await response.json();
    console.log('✅ Task deleted:', result);

    // Reload tasks to reflect the change
    loadTasks();
  } catch (error) {
    console.error('❌ Error deleting task:', error);
    alert('Error deleting task. Is the backend running?');
  }
}

// ============================================
// Function: Render tasks on the page
// ============================================
function renderTasks(tasks) {
  // Clear the task list
  taskList.innerHTML = '';

  // If no tasks, show placeholder
  if (tasks.length === 0) {
    taskList.innerHTML = '<li class="placeholder">No tasks yet. Add one to get started! 🚀</li>';
    return;
  }

  // Loop through each task and create list items
  tasks.forEach(task => {
    // Create list item element
    const li = document.createElement('li');
    li.className = 'task-item';

    // Add 'completed' class if task is completed
    if (task.completed) {
      li.classList.add('completed');
    }

    // Create HTML content for the task item
    li.innerHTML = `
      <div class="task-content">
        <input 
          type="checkbox" 
          class="task-checkbox" 
          ${task.completed ? 'checked' : ''}
          onchange="toggleTask(${task.id}, ${task.completed})"
        >
        <span class="task-title">${escapeHtml(task.title)}</span>
      </div>
      <button 
        class="delete-btn" 
        onclick="deleteTask(${task.id})"
        title="Delete task"
      >
        🗑️
      </button>
    `;

    // Add the task item to the list
    taskList.appendChild(li);
  });
}

// ============================================
// Function: Escape HTML to prevent XSS attacks
// ============================================
function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
