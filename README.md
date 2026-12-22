# ProjectSem03 - Cooperative Gig Services Platform

**Semester 3 CSE-DS Project | Smart India Hackathon 2026**

---

## Project Overview

The **Sahakar Gig Platform** is a cooperative-owned digital service marketplace and workforce management system designed for Smart India Hackathon 2026 (Problem Statement: SIH26089). This semester project implements **60% of the full project features**, providing a functional cooperative platform with essential services.

### Key Features (60% Implementation)

#### ✅ Authentication & Authorization
- User registration and login (Customer, Worker, Society roles)
- JWT-based authentication (demo mode with preset credentials)
- Role-based access control

#### ✅ Worker Management
- Worker registration with skill profiling
- Primary and secondary skills support
- Certification tracking
- Online/offline status management
- Worker profiles with hourly rates

#### ✅ Job Booking System
- Customer job creation with service categories
- Job status tracking (REQUESTED → MATCHED → COMPLETED)
- Job category filtering (Plumbing, Electrical, Househelp, Beauty & Spa)
- Customer job history view

#### ✅ Society Management
- Society registration and verification
- Society dashboard with member management
- Job tracking per society

#### ✅ Core Functionalities
- Demo credentials (all passwords: `password123`)
- Multi-role support (Customer / Worker / Society Admin)
- Responsive design with Tailwind CSS
- Leaflet map integration for location services

---

## Technology Stack

### Frontend
- **React 18** with React Router v6
- **Vite** build tool
- **Tailwind CSS** for styling
- **Leaflet** for interactive maps
- **React Context** for state management

### Backend
- **Node.js + Express** REST API
- **MongoDB Atlas** (with in-memory fallback for demo)
- **JSON Web Tokens** for authentication
- Modular route structure (14+ routes)

### Project Structure
```
ProjectSem03/
├── backend/           # Node.js Express API
│   ├── server.js      # Entry point
│   ├── package.json   # Dependencies
│   └── src/
│       ├── config/    # Database configuration
│       ├── middleware/ # Auth middleware
│       ├── controllers/ # Route handlers
│       ├── models/    # Data models
│       └── routes/    # API routes (7 route groups)
├── frontend/          # React Vite frontend
│   ├── package.json   # Frontend dependencies
│   ├── vite.config.js # Build configuration
│   ├── tailwind.config.js # Styling config
│   ├── index.html     # Entry HTML
│   └── src/
│       ├── main.jsx   # React root
│       ├── App.jsx    # Main application component
│       ├── context/   # Auth context
│       ├── components/ # Reusable components (Navbar)
│       └── pages/     # Page components (6 pages)
```

---

## Demo Credentials

All accounts use password: **`password123`**

| Role | Email | Description |
|------|-------|-------------|
| **Customer** | `customer@demo.coop` | Place service bookings, view jobs |
| **Worker** | `worker@demo.coop` | Accept jobs, manage profile, go online/offline |
| **Society Admin** | `society@demo.coop` | Manage society, view workers, verify jobs |

---

## Local Development

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/kandhwayanushka-hue/ProjectSem03.git
cd ProjectSem03

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Running the Project

```bash
# Start backend server (port 5000)
cd backend
npm run dev

# Start frontend client (port 5173)
cd frontend
npm run dev
```

Open **http://localhost:5173** in your browser to access the platform.

---

## API Endpoints (Selected)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Worker Routes
- `POST /api/worker/register` - Register worker
- `PATCH /api/worker/status` - Update online status
- `GET /api/worker/profile` - Get worker profile
- `GET /api/worker/` - List all workers

### Job Routes
- `POST /api/jobs` - Create new job
- `GET /api/jobs/customer` - Get customer's jobs
- `GET /api/jobs/category/:category` - Get jobs by category
- `GET /api/jobs/active` - Get active jobs for allocation
- `PATCH /api/jobs/:id/status` - Update job status

### Society Routes
- `POST /api/society/register` - Register society
- `GET /api/society/` - List all societies
- `GET /api/society/:id` - Get society details
- `PATCH /api/society/:id/verify` - Verify society

---

## Project Status: 60% Implementation

This semester project covers the core essential features needed for a cooperative gig platform:

### Completed (✅)
- User authentication system with 3 roles
- Worker skill profiling and registration
- Customer job booking system
- Job status lifecycle management
- Society registration and management
- Demo environment with preset credentials
- Responsive UI with modern styling

### Future Enhancements (Roadmap)
- MongoDB Atlas integration (currently using in-memory fallback)
- Advanced fair allocation engine (7-factor scoring)
- Digital payment integration (UPI/demo payments)
- Two-sided rating and feedback system
- Worker wellness and earnings tracking
- Community impact dashboard
- Multilingual support (English + Hindi)
- PWA (Progressive Web App) features

---

## Live Demo

🚀 **Frontend (Vercel):** https://frontend-tau-one-51.vercel.app

The platform is deployed live and can be tested using the demo credentials above. You can also run it locally with the steps in [Local Development](#local-development).

---

**Built for:** Smart India Hackathon 2026 — Ministry of Cooperation / NCCT  
**Semester:** 3 | **Department:** CSE - Data Science  
**Course:** 25VA351  
**Student:** Anushka Kandhway  
**Roll No.:** 2503215400035