import express from 'express';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Customer creates a new job
router.post('/', auth, async (req, res) => {
  const { 
    title, 
    description, 
    serviceCategory, 
    location, 
    urgency,
    budget,
    customerType 
  } = req.body;

  if (!title || !description || !serviceCategory) {
    return res.status(400).json({ message: 'Title, description, and service category are required' });
  }

  const job = {
    id: `JOB-${Date.now().toString().slice(-7)}`,
    code: `JOB-2024-${Date.now().toString().slice(-5)}`,
    customerId: req.userId,
    customerType: customerType || 'household',
    title,
    description,
    serviceCategory,
    location: location || { lat: 28.6139, lng: 77.2090 },
    urgency: urgency || 'normal',
    budget: budget || 500,
    status: 'REQUESTED',
    createdAt: new Date().toISOString(),
    workerId: null,
    workerName: null
  };

  mockStore.addJob(job);
  res.status(201).json({ message: 'Job created successfully', job });
});

// Get jobs for a customer
router.get('/customer', auth, async (req, res) => {
  const jobs = mockStore.jobs.filter(j => j.customerId === req.userId || true);
  res.json({ jobs });
});

// Get jobs by category
router.get('/category/:category', auth, async (req, res) => {
  const category = req.params.category;
  const jobs = mockStore.jobs.filter(j => j.serviceCategory === category && j.status !== 'COMPLETED');
  res.json({ jobs, count: jobs.length });
});

// Get all active jobs (for worker allocation)
router.get('/active', auth, async (req, res) => {
  const jobs = mockStore.jobs.filter(j => j.status === 'REQUESTED' || j.status === 'MATCHED');
  res.json({ jobs, count: jobs.length });
});

// Update job status (allocation, acceptance, completion)
router.patch('/:id/status', auth, async (req, res) => {
  const { status } = req.body;
  const jobIndex = mockStore.jobs.findIndex(j => j.id === req.params.id);

  if (jobIndex === -1) return res.status(404).json({ message: 'Job not found' });

  mockStore.jobs[jobIndex].status = status;
  mockStore.jobs[jobIndex].updatedAt = new Date().toISOString();

  // If accepting a job, assign to worker
  if (status === 'MATCHED' && req.body.workerId) {
    mockStore.jobs[jobIndex].workerId = req.body.workerId;
  }

  res.json({ message: `Job status updated to ${status}`, job: mockStore.jobs[jobIndex] });
});

export default router;