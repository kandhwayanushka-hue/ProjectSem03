import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

export const connectDB = () => {
  if (!MONGODB_URI) {
    console.log('ℹ️ No MONGODB_URI set — using in-memory demo store');
    return;
  }
  mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
    .then(() => console.log('✅ MongoDB Connected for SIH26089-Sem03'))
    .catch((err) => {
      console.warn('⚠️ MongoDB connection failed, using in-memory fallback');
      console.error(err.message);
    });
};

// In-memory fallback store for demo purposes
export const mockStore = {
  users: [
    { id: 'CUST-001', name: 'Rajesh Kumar', email: 'customer@demo.coop', password: 'password123', role: 'customer', phone: '9876543210' },
    { id: 'WRK-001', name: 'Worker Demo 01', email: 'worker@demo.coop', password: 'password123', role: 'worker', phone: '9876543211' },
    { id: 'SOC-001', name: 'Central Metro Society', email: 'society@demo.coop', password: 'password123', role: 'society', phone: '9876543212' },
  ],
  workers: [
    { id: 'WRK-001', name: 'Worker Demo 01', primarySkill: 'Plumbing', secondarySkills: ['Electrical'], certifications: ['Certified Plumber'], location: { lat: 28.6139, lng: 77.2090 }, hourlyRate: 500, isOnline: true, totalJobs: 0, totalEarnings: 0, rating: 4.5, createdAt: '2026-01-01T00:00:00.000Z' },
    { id: 'WRK-002', name: 'Worker Demo 02', primarySkill: 'Electrical', secondarySkills: ['General Maintenance'], certifications: ['Certified Electrician'], location: { lat: 28.6200, lng: 77.2150 }, hourlyRate: 450, isOnline: false, totalJobs: 0, totalEarnings: 0, rating: 4.2, createdAt: '2026-01-01T00:00:00.000Z' },
  ],
  jobs: [
    { id: 'JOB-DEMO-001', code: 'JOB-2026-DEMO-001', customerId: 'CUST-001', customerType: 'household', title: 'Kitchen tap leakage', description: 'Kitchen tap is leaking continuously since morning', serviceCategory: 'Plumbing', location: { lat: 28.6139, lng: 77.2090 }, urgency: 'high', budget: 500, status: 'REQUESTED', createdAt: '2026-01-01T00:00:00.000Z', workerId: null, workerName: null },
  ],
  societies: [
    { id: 'SOC-001', name: 'Central Metro Society', location: { lat: 28.6139, lng: 77.2090 }, contactPerson: 'Society Admin', phone: '9876543212', email: 'society@demo.coop', verified: true, totalMembers: 2, totalJobs: 1, createdAt: '2026-01-01T00:00:00.000Z' },
  ],

  // User methods
  addUser: (user) => { mockStore.users.push(user); return user; },
  findUser: (filter) => mockStore.users.find(f => filter.email === f.email),

  // Worker methods
  addWorker: (worker) => { mockStore.workers.push(worker); return worker; },
  findWorker: (filter) => mockStore.workers.find(f => filter.id === f.id),

  // Job methods
  addJob: (job) => { mockStore.jobs.push(job); return job; },
  findJobs: (filter) => mockStore.jobs.filter(j =>
    (!filter.status || j.status === filter.status) &&
    (!filter.category || j.serviceCategory === filter.category)
  ),

  // Society methods
  addSociety: (society) => { mockStore.societies.push(society); return society; },
  findSocieties: (filter) => mockStore.societies.filter(s =>
    (!filter.name || s.name.includes(filter.name))
  )
};