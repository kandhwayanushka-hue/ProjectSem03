import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DEMO_USERS = {
  customer: { id: 'CUST-001', name: 'Rajesh Kumar', email: 'customer@demo.coop', role: 'customer' },
  worker: { id: 'WRK-001', name: 'Worker Demo 01', email: 'worker@demo.coop', role: 'worker' },
  society: { id: 'SOC-001', name: 'Central Metro Society', email: 'society@demo.coop', role: 'society' },
};

export function LandingPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const quickLogin = (role) => {
    login(DEMO_USERS[role]);
    navigate(`/${role}`);
  };

  return (
    <div className="hero">
      <div>
        <h1>Sahakar Gig Platform</h1>
        <p>Cooperative-owned digital marketplace for household &amp; community services</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => quickLogin('customer')}
            className="btn btn-primary px-6 py-3 rounded-lg"
          >
            Continue as Customer
          </button>
          <button
            onClick={() => quickLogin('worker')}
            className="btn btn-secondary px-6 py-3 rounded-lg"
          >
            Continue as Worker
          </button>
          <button
            onClick={() => quickLogin('society')}
            className="btn btn-success px-6 py-3 rounded-lg"
          >
            Continue as Society Admin
          </button>
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Or <Link to="/login" className="text-red-600 underline">login</Link> /{' '}
          <Link to="/register" className="text-red-600 underline">create an account</Link>
        </p>
      </div>
    </div>
  );
}