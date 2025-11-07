# Task Management Application

A full-stack task management application built with React and Node.js/Express, featuring user authentication, task CRUD operations, and a modern UI.

## 🚀 Features

- User authentication with JWT tokens
- Task CRUD operations (Create, Read, Update, Delete)
- Task search functionality
- User profile management
- Protected routes
- Modern, responsive UI with Tailwind CSS

## 🛠 Tech Stack

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs  
**Frontend:** React, React Router, Axios, Tailwind CSS, Vite

## 🔧 Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
npm install
```

2. Create `.env` file:
```env
MONGO_URI=mongodb://localhost:27017/taskapp
JWT_SECRET=your-secret-key-here
PORT=5000
```

3. Start server:
```bash
npm run dev  # Development
npm start    # Production
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
npm install
```

2. Start development server:
```bash
npm run dev
```

**Access:** Frontend: http://localhost:5173 | Backend: http://localhost:5000

## 📡 API Routes

**Base URL:** `http://localhost:5000/api`

### Authentication (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |

**Register Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Login Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Tasks (`/api/tasks`) - *All require authentication*

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks?q=search` | Get all tasks (optional search) |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

**Create Task Body:**
```json
{
  "title": "Task title",
  "description": "Optional description"
}
```

**Update Task Body:** (all fields optional)
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

### User (`/api/user`) - *All require authentication*

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user/profile` | Get user profile |
| PUT | `/api/user/update` | Update profile |

**Update Profile Body:** (all fields optional)
```json
{
  "name": "Updated Name",
  "email": "newemail@example.com",
  "password": "newpassword"
}
```

**Headers for protected routes:**
```
Authorization: Bearer <jwt_token>
```

## 🎨 Frontend Routes

- `/` → Redirects to dashboard
- `/login` → Login page (public)
- `/register` → Registration page (public)
- `/dashboard` → Task dashboard (protected)
- `/profile` → User profile (protected)

## 🗄 Database Schema

**User:**
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

**Task:**
```javascript
{
  user: ObjectId (ref: User),
  title: String (required),
  description: String,
  completed: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

## 📝 Application Flow

1. **Authentication:** User registers/logs in → JWT token stored in localStorage
2. **Protected Routes:** Token verified on protected pages and API requests
3. **Task Management:** Users can create, view, update, and delete their own tasks
4. **Search:** Tasks can be filtered by title using query parameter `q`

## 🔒 Security

- Password hashing with bcryptjs
- JWT token authentication (expires in 1 day)
- Protected API routes with middleware
- Protected frontend routes
- User-specific task access
