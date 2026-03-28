# 📝 To-Do List Application - Complete Guide

A simple full-stack To-Do List application built with Node.js + Express backend and vanilla HTML + CSS + JavaScript frontend.

## 📋 Project Structure

```
todolist/
├── backend/
│   ├── server.js          # Express server (API)
│   └── package.json       # Dependencies
├── frontend/
│   ├── index.html         # Main page
│   ├── script.js          # JavaScript logic (Fetch API)
│   └── style.css          # CSS styles
├── SETUP_PT_BR.md         # Portuguese guide
├── API_DOCUMENTATION.md   # API examples
└── README.md              # This file
```

---

## 🚀 Quick Start

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Start the Backend Server

```bash
npm start
```

You should see:
```
✅ Server is running on http://localhost:3000
📝 To-Do List API is ready for use!
```

Keep this terminal open.

### Step 3: Open Frontend

Open `frontend/index.html` in your browser or use Live Server (VS Code extension):
- Right-click `index.html` → "Open with Live Server"

Or use Python:
```bash
cd frontend
python -m http.server 5500
```
Then visit: `http://localhost:5500`

---

## 🧪 Testing the API

### Using Postman (Recommended)

1. Download [Postman](https://www.postman.com/downloads/)
2. Ensure backend is running on `http://localhost:3000`

#### Get all tasks
- Method: `GET`
- URL: `http://localhost:3000/tasks`

#### Create a task
- Method: `POST`
- URL: `http://localhost:3000/tasks`
- Body (JSON):
```json
{
  "title": "Learn JavaScript"
}
```

#### Update a task
- Method: `PUT`
- URL: `http://localhost:3000/tasks/1`
- Body (JSON):
```json
{
  "completed": true
}
```

#### Delete a task
- Method: `DELETE`
- URL: `http://localhost:3000/tasks/1`

### Using cURL

```bash
# Get all tasks
curl http://localhost:3000/tasks

# Create task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Learn Node.js\"}"

# Update task
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d "{\"completed\":true}"

# Delete task
curl -X DELETE http://localhost:3000/tasks/1
```

---

## 📖 Code Overview

### Backend Features

- **Express server** on port 3000
- **CORS enabled** for frontend communication
- **In-memory storage** using JavaScript array
- **Full CRUD operations** (Create, Read, Update, Delete)
- **Proper HTTP status codes** (200, 201, 404)

### Frontend Features

- **Fetch API** for HTTP requests
- **Dynamic UI updates** without page reload
- **Task management** (add, complete, delete)
- **Input validation** and error handling
- **XSS protection** with HTML escaping
- **Responsive design** for mobile devices

### Data Format

```json
{
  "id": 1,
  "title": "Learn JavaScript",
  "completed": false
}
```

---

## 🔄 Application Flow

1. **Page loads** → `loadTasks()` calls GET `/tasks`
2. **User enters title** → `addTask()` calls POST `/tasks`
3. **User checks checkbox** → `toggleTask()` calls PUT `/tasks/:id`
4. **User clicks delete** → `deleteTask()` calls DELETE `/tasks/:id`
5. **After each action** → `loadTasks()` refreshes the list

---

## 💡 For Beginners

### What is Express?
Express is a lightweight framework that makes building web servers and APIs easy in JavaScript.

### What is CORS?
CORS allows your frontend (different port) to communicate with your backend (port 3000).

### What is Fetch API?
Modern way to make HTTP requests from JavaScript. It replaces the old `XMLHttpRequest`.

### What is JSON?
Lightweight data format for exchanging information between server and client.

### What is async/await?
Allows code to wait for server responses without freezing the interface.

---

## ✅ Best Practices Included

✅ Input validation (empty titles rejected)
✅ XSS protection (HTML escaping)
✅ Proper HTTP status codes
✅ Error handling with try/catch
✅ Clear code comments
✅ Responsive design
✅ Confirmation dialogs for deletion

---

## ⚠️ Troubleshooting

### "Cannot GET /tasks"
- Don't access API directly in browser
- Use Postman or access `index.html` from frontend

### CORS Error / Failed to fetch
- Verify backend is running on `http://localhost:3000`
- Use `http://`, not `file://` to open frontend
- Check CORS is enabled in `server.js`

### "Port 3000 already in use"
- Another app is using port 3000
- Change port in `server.js` (line ~108) and `script.js` (line ~3)

---

## 📚 Next Steps to Learn More

1. Add a real database (MongoDB, SQLite, PostgreSQL)
2. Implement user authentication (Login/Signup)
3. Add task categories
4. Add priority levels
5. Learn React or Vue for advanced frontend
6. Deploy to Heroku or Vercel

---

For detailed API examples, see [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

For Portuguese guide, see [SETUP_PT_BR.md](SETUP_PT_BR.md)

Happy coding! 🚀

