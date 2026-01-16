import express from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// In-memory user storage (replace with database in production)
const users = new Map();
let userId = 1;

/**
 * Register a new user
 */
router.post('/register', (req, res) => {
  try {
    const { username, password } = req.body;

    // Validation
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    if (username.length < 3) {
      return res.status(400).json({ message: 'Username must be at least 3 characters' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    // Check if user already exists
    for (const [, user] of users) {
      if (user.username === username) {
        return res.status(400).json({ message: 'Username already exists' });
      }
    }

    // Create new user
    const newUser = {
      id: userId++,
      username,
      password, // In production, hash this!
      createdAt: new Date().toISOString(),
    };

    users.set(newUser.id, newUser);

    // Create session
    req.session.userId = newUser.id;
    req.session.username = newUser.username;

    // Send response without password
    const { password: _, ...userWithoutPassword } = newUser;
    res.status(201).json({
      message: 'Registration successful',
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Registration failed' });
  }
});

/**
 * Login user
 */
router.post('/login', (req, res) => {
  try {
    const { username, password } = req.body;

    // Validation
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    // Find user
    let foundUser = null;
    for (const [, user] of users) {
      if (user.username === username && user.password === password) {
        foundUser = user;
        break;
      }
    }

    if (!foundUser) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    // Create session
    req.session.userId = foundUser.id;
    req.session.username = foundUser.username;

    // Send response without password
    const { password: _, ...userWithoutPassword } = foundUser;
    res.json({
      message: 'Login successful',
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Login failed' });
  }
});

/**
 * Logout user
 */
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Logout failed' });
    }
    res.clearCookie('connect.sid');
    res.json({ message: 'Logout successful' });
  });
});

/**
 * Get current user
 */
router.get('/me', requireAuth, (req, res) => {
  const user = users.get(req.session.userId);
  
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.json({ user: userWithoutPassword });
});

export default router;