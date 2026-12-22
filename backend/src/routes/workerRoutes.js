import express from 'express';
import { auth } from '../middleware/auth.js';
import { mockStore } from '../config/db.js';

const router = express.Router();

// Register a new worker
router.post('/register', auth, async (req, res) => {
  const {
    name,
    primarySkill,
    secondarySkills,
    certifications,
    location,
    hourlyRate
  } = req.body;

  if (!name || !primarySkill) {
    return res.status(400).json({ message: 'Name and primary skill are required' });
  }

  const worker = {
    id: `WRK-${Date.now().toString().slice(-6)}`,
    name,
    primarySkill,
    secondarySkills: secondarySkills || [],
    certifications: certifications || [],
    location: location || { lat: 28.6139, lng: 77.2090 },
    hourlyRate: hourlyRate || 500,
    isOnline: false,
    totalJobs: 0,
    totalEarnings: 0,
    rating: 0,
    createdAt: new Date().toISOString()
  };

  mockStore.addWorker(worker);
  res.status(201).json({ message: 'Worker registered successfully', worker });
});

// Update worker status (online/offline)
router.patch('/status', auth, async (req, res) => {
  const { isOnline } = req.body;
  const worker = mockStore.workers.find(w => w.id === req.userId);

  if (!worker) return res.status(404).json({ message: 'Worker not found' });

  worker.isOnline = isOnline ?? true;
  res.json({ message: `Worker ${isOnline ? 'now online' : 'now offline'}`, worker });
});

// Get worker profile
router.get('/profile', auth, async (req, res) => {
  const worker = mockStore.workers.find(w => w.id === req.userId);
  if (!worker) return res.status(404).json({ message: 'Worker not found' });
  res.json({ worker });
});

// Get all workers (for job allocation)
router.get('/', auth, async (req, res) => {
  const workers = mockStore.workers;
  res.json({ workers });
});

export default router;