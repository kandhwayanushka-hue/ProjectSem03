import express from 'express';
import { auth } from '../middleware/auth.js';
import { mockStore } from '../config/db.js';

const router = express.Router();

// Register a new society
router.post('/register', auth, async (req, res) => {
  const { name, location, contactPerson, phone, email } = req.body;

  if (!name || !contactPerson) {
    return res.status(400).json({ message: 'Society name and contact person are required' });
  }

  const society = {
    id: `SOC-${Date.now().toString().slice(-6)}`,
    name,
    location: location || { lat: 28.6139, lng: 77.2090 },
    contactPerson,
    phone: phone || '9876543210',
    email: email || 'society@demo.coop',
    verified: false,
    totalMembers: 0,
    totalJobs: 0,
    createdAt: new Date().toISOString()
  };

  mockStore.addSociety(society);
  res.status(201).json({ message: 'Society registered successfully', society });
});

// Get all societies
router.get('/', auth, async (req, res) => {
  const societies = mockStore.societies;
  res.json({ societies });
});

// Get society by ID
router.get('/:id', auth, async (req, res) => {
  const society = mockStore.societies.find(s => s.id === req.params.id);
  if (!society) return res.status(404).json({ message: 'Society not found' });
  res.json({ society });
});

// Update society verification status
router.patch('/:id/verify', auth, async (req, res) => {
  const { verified } = req.body;
  const society = mockStore.societies.find(s => s.id === req.params.id);

  if (!society) return res.status(404).json({ message: 'Society not found' });

  society.verified = verified;
  res.json({ message: `Society ${verified ? 'verified' : 'unverified'}`, society });
});

export default router;