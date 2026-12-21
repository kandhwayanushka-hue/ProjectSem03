import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/sih-sem03';

export const connectDB = () => {
  mongoose.connect(MONGODB_URI)
    .then(() => console.log('✅ MongoDB Connected for SIH26089-Sem03'))
    .catch((err) => {
      console.warn('⚠️ MongoDB connection failed, using in-memory fallback');
      console.error(err.message);
    });
};

// In-memory fallback store for demo purposes
let dbConnected = false;

export const mockStore = {
  users: [],
  workers: [],
  jobs: [],
  societies: [],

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