import express from 'express';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Register a new user
router.post('/register', async (req, res) => {
  const { name, email, password, role, phone } = req.body;
  
  // Basic validation
  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: 'Please provide all required fields' });
  }

  // Check if user already exists
  const existingUser = mockStore.findUser({ email });
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists with this email' });
  }

  // Create user (hashed password in production)
  const user = {
    id: Date.now().toString(),
    name,
    email,
    password, // In production: hashed password
    role,
    phone,
    createdAt: new Date().toISOString()
  };

  mockStore.addUser(user);
  res.status(201).json({ message: 'User registered successfully', user });
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = mockStore.findUser({ email });
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  // Simple password check (in production: compare hashed passwords)
  if (user.password !== password) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Generate JWT (simplified for demo)
  const token = `demo-token-${user.id}-${Date.now()}`;

  res.json({
    message: 'Login successful',
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  });
});

// Protected route example
router.get('/profile', auth, (req, res) => {
  const user = mockStore.users.find(u => u.id === req.userId);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ user });
});

export default router;