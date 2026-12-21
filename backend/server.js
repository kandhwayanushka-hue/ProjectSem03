import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './src/config/db.js';

import authRoutes from './src/routes/authRoutes.js';
import workerRoutes from './src/routes/workerRoutes.js';
import jobRoutes from './src/routes/jobRoutes.js';
import societyRoutes from './src/routes/societyRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : '*';

// Connect Database (MongoDB Atlas with atomic store fallback)
connectDB();

// Middleware
app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-demo-user-id']
}));
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'UP',
    problemStatementId: 'SIH26089-Sem03',
    service: 'Semester 3 Cooperative Gig Platform Backend',
    department: 'Ministry of Cooperation / NCCT',
    environment: 'Demo Environment',
    timestamp: new Date().toISOString()
  });
});

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/worker', workerRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/society', societyRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[Global Error Handler]', err.message);
  res.status(500).json({
    success: false,
    message: 'An error occurred while processing your cooperative platform request. Please try again.'
  });
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` Ministry of Cooperation / NCCT - SIH26089-Sem03 Platform `);
  console.log(` Cooperative Gig Services API Server running on port ${PORT}`);
  console.log(` Health Check: http://localhost:${PORT}/api/health`);
  console.log(`=======================================================`);
});