import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export function LandingPage({ onLogin }) {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  if (user) {
    // Auto-login if user already exists
    setTimeout(() => {
      navigate(`/${user.role}`);
    }, 1000);
    return null;
  }

  return (
    <div className="hero">
      <div>
        <h1>Sahakar Gig Platform</h1>
        <p>Cooperative-owned digital marketplace for household & community services</p>
        <div className="space-y-4">
          <button 
            onClick={() => login({ id: 'CUST-001', name: 'Customer', email: 'customer@demo.coop', role: 'customer' })}
            className="btn btn-primary px-6 py-3 rounded-lg">
            Continue as Customer
          </button>
          <button 
            onClick={() => login({ id: 'WRK-001', name: 'Worker', email: 'worker@demo.coop', role: 'worker' })}
            className="btn btn-secondary px-6 py-3 rounded-lg mt-4">
            Continue as Worker
          </button>
          <button 
            onClick={() => login({ id: 'SOC-001', name: 'Society', email: 'society@demo.coop', role: 'society' })}
            className="btn btn-success px-6 py-3 rounded-lg mt-4">
            Continue as Society Admin
          </button>
        </div>
      </div>
    </div>
  );
}