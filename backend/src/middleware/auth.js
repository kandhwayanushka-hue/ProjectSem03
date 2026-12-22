import { mockStore } from '../config/db.js';

// Simple authentication middleware for demo
export const auth = (req, res, next) => {
  try {
    // For demo purposes, look for demo user in headers or use a default
    const authHeader = req.headers['authorization'];
    let userId;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      if (token.startsWith('demo-token-')) {
        // Token format: demo-token-<userId>-<timestamp>
        const raw = token.slice('demo-token-'.length);
        userId = raw.slice(0, raw.lastIndexOf('-'));
      } else {
        userId = req.query.demoId || 'CUST-001';
      }
    } else {
      // Default demo user if no token provided
      userId = req.query.demoId || 'CUST-001';
    }

    // Attach user info to request
    req.userId = userId;

    // Find user in mock store
    const user = mockStore.users.find(u => u.id === userId);
    if (!user) {
      // Create default demo user if not exists
      const demoUser = {
        id: userId,
        name: 'Demo User',
        email: `${userId.toLowerCase()}@demo.coop`,
        password: 'password123',
        role: 'customer',
        phone: '9876543210',
        createdAt: new Date().toISOString()
      };
      mockStore.addUser(demoUser);
    }

    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Role authorization middleware
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.userId) return res.status(401).json({ message: 'Unauthorized' });

    const user = mockStore.users.find(u => u.id === req.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (!roles.includes(user.role)) {
      return res.status(403).json({ message: `Access denied. Required roles: ${roles.join(', ')}` });
    }

    next();
  };
};