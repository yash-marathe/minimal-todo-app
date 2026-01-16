import express from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// In-memory todo storage (replace with database in production)
const todos = new Map();
let todoId = 1;

// All routes require authentication
router.use(requireAuth);

/**
 * Get all todos for the current user
 */
router.get('/', (req, res) => {
  try {
    const userTodos = Array.from(todos.values())
      .filter((todo) => todo.userId === req.session.userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json(userTodos);
  } catch (error) {
    console.error('Error fetching todos:', error);
    res.status(500).json({ message: 'Failed to fetch todos' });
  }
});

/**
 * Create a new todo
 */
router.post('/', (req, res) => {
  try {
    const { text } = req.body;

    // Validation
    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Todo text is required' });
    }

    if (text.length > 200) {
      return res.status(400).json({ message: 'Todo text must be less than 200 characters' });
    }

    // Create new todo
    const newTodo = {
      id: todoId++,
      userId: req.session.userId,
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    todos.set(newTodo.id, newTodo);

    res.status(201).json(newTodo);
  } catch (error) {
    console.error('Error creating todo:', error);
    res.status(500).json({ message: 'Failed to create todo' });
  }
});

/**
 * Update a todo
 */
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { text, completed } = req.body;

    const todo = todos.get(parseInt(id));

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    // Check ownership
    if (todo.userId !== req.session.userId) {
      return res.status(403).json({ message: 'Not authorized to update this todo' });
    }

    // Update fields
    if (text !== undefined) {
      if (!text.trim()) {
        return res.status(400).json({ message: 'Todo text cannot be empty' });
      }
      if (text.length > 200) {
        return res.status(400).json({ message: 'Todo text must be less than 200 characters' });
      }
      todo.text = text.trim();
    }

    if (completed !== undefined) {
      todo.completed = Boolean(completed);
    }

    todo.updatedAt = new Date().toISOString();

    res.json(todo);
  } catch (error) {
    console.error('Error updating todo:', error);
    res.status(500).json({ message: 'Failed to update todo' });
  }
});

/**
 * Delete a todo
 */
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const todo = todos.get(parseInt(id));

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    // Check ownership
    if (todo.userId !== req.session.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this todo' });
    }

    todos.delete(parseInt(id));

    res.json({ message: 'Todo deleted successfully', id: parseInt(id) });
  } catch (error) {
    console.error('Error deleting todo:', error);
    res.status(500).json({ message: 'Failed to delete todo' });
  }
});

export default router;