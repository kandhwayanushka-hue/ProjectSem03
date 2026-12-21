import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Container } from './styles';

import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';
import { CustomerDashboard } from './pages/customer/Dashboard';
import { WorkerDashboard } from './pages/worker/Dashboard';
import { SocietyDashboard } from './pages/society/Dashboard';

// Demo user store (simplified)
const demoUsers = {
  customer: { id: 'CUST-001', name: 'Rajesh Kumar', email: 'customer@demo.coop', role: 'customer' },
  worker: { id: 'WRK-001', name: 'Worker Demo 01', email: 'worker@demo.coop', role: 'worker' },
  society: { id: 'SOC-001', name: 'Central Metro Society', email: 'society@demo.coop', role: 'society' }
};

export function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const navigate = useNavigate();

  // Check for demo login
  const handleLogin = (role) => {
    setIsLoggedIn(true);
    setUserRole(role);
    navigate(`/${role}`);
  };

  // Handle logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    navigate('/');
  };

  return (
    <Router>
      <Container>
        {isLoggedIn ? (
          <>
            <Navbar role={userRole} onLogout={handleLogout} />
            <main className="flex-1 p-4">
              <Routes>
                <Route path="/" element={<LandingPage onLogin={handleLogin} />} />
                <Route path="/customer" element={<CustomerDashboard />} />
                <Route path="/worker" element={<WorkerDashboard />} />
                <Route path="/society" element={<SocietyDashboard />} />
              </Routes>
            </main>
            <footer className="mt-8 text-center text-sm text-slate-500">
              © {new Date().getFullYear()} Sahakar Gig Platform - Semester 3 Project
            </footer>
          </>
        ) : (
          <div className="min-h-screen flex items-center justify-center bg-coop-dark text-white">
            <div className="text-center p-8">
              <h1 className="text-3xl font-bold mb-4">Sahakar Gig Platform</h1>
              <p className="text-lg mb-6">Cooperative Workforce & Services Infrastructure</p>
              <div className="space-y-4">
                <button 
                  onClick={() => handleLogin('customer')}
                  className="btn btn-primary px-6 py-3 rounded-lg">
                  Customer Login
                </button>
                <button 
                  onClick={() => handleLogin('worker')}
                  className="btn btn-secondary px-6 py-3 rounded-lg mt-4">
                  Worker Login
                </button>
                <button 
                  onClick={() => handleLogin('society')}
                  className="btn btn-success px-6 py-3 rounded-lg mt-4">
                  Society Login
                </button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </Router>
  );
}