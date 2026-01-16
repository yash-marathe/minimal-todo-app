# Minimal Todo App

A minimal, modern todo list application with React frontend and Node.js backend. Features clean UI, authentication, and full CRUD operations.

## Features

- ✨ Clean, minimal UI with smooth animations
- 🌓 Light/dark mode toggle
- 📱 Fully responsive design
- 🔐 User authentication (register/login)
- ✅ Full CRUD operations for todos
- 🎯 Filter todos (All, Active, Completed)
- 💾 Session-based authentication
- 🚀 Easy setup with Docker Compose

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- Context API for state management
- Fetch API for HTTP requests

### Backend
- Node.js
- Express.js
- In-memory data persistence
- Session-based authentication
- CORS enabled

## Quick Start

### Using Docker Compose (Recommended)

```bash
# Clone the repository
git clone https://github.com/yash-marathe/minimal-todo-app.git
cd minimal-todo-app

# Start the application
docker-compose up
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:3000

### Manual Setup

#### Prerequisites
- Node.js 18+ and npm

#### Installation

```bash
# Install all dependencies
npm run install:all

# Or install manually
npm install
cd frontend && npm install
cd ../backend && npm install
```

#### Running the Application

**Development mode (both frontend and backend):**
```bash
npm run dev
```

**Or run separately:**

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

**Production build:**
```bash
# Build frontend
npm run build

# Start backend
npm run start:backend
```

## Project Structure

```
minimal-todo-app/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddTodo.jsx
│   │   │   ├── Auth.jsx
│   │   │   ├── FilterButtons.jsx
│   │   │   ├── ThemeToggle.jsx
│   │   │   ├── TodoItem.jsx
│   │   │   └── TodoList.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   ├── index.jsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── todos.js
│   ├── server.js
│   └── package.json
├── docker-compose.yml
├── package.json
├── .gitignore
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Todos
- `GET /api/todos` - Get all todos for the current user
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Add Todos**: Use the input field to add new todos
3. **Mark Complete**: Click the checkbox to toggle todo completion
4. **Filter**: Use filter buttons to view All, Active, or Completed todos
5. **Delete**: Click the delete button to remove a todo
6. **Theme Toggle**: Click the sun/moon icon to switch between light and dark modes

## Development

### Adding New Features

1. Frontend components go in `frontend/src/components/`
2. Backend routes go in `backend/routes/`
3. Middleware goes in `backend/middleware/`

### Environment Variables

Create `.env` files in frontend and backend directories if needed:

**Backend `.env`:**
```
PORT=3000
SESSION_SECRET=your-secret-key-change-in-production
```

**Frontend `.env`:**
```
VITE_API_URL=http://localhost:3000
```

## License

MIT

## Author

Yash Marathe

## Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.