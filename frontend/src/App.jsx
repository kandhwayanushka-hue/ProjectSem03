import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';
import { CustomerDashboard } from './pages/customer/Dashboard';
import { WorkerDashboard } from './pages/worker/Dashboard';
import { SocietyDashboard } from './pages/society/Dashboard';

function RequireRole({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to={`/${user.role}`} replace />;
  return children;
}

export function App() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar role={user?.role || null} onLogout={handleLogout} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/customer"
            element={
              <RequireRole role="customer">
                <CustomerDashboard />
              </RequireRole>
            }
          />
          <Route
            path="/worker"
            element={
              <RequireRole role="worker">
                <WorkerDashboard />
              </RequireRole>
            }
          />
          <Route
            path="/society"
            element={
              <RequireRole role="society">
                <SocietyDashboard />
              </RequireRole>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="mt-8 py-4 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Sahakar Gig Platform - Semester 3 Project
      </footer>
    </div>
  );
}

export default App;