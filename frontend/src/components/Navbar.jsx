import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Navbar({ role = null, onLogout }) {
  const { user } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">Sahakar Gig</Link>
      <div className="nav-links">
        {role === 'customer' && (
          <>
            <Link to="/customer">My Dashboard</Link>
          </>
        )}
        {role === 'worker' && (
          <>
            <Link to="/worker">Worker Dashboard</Link>
          </>
        )}
        {role === 'society' && (
          <>
            <Link to="/society">Society Dashboard</Link>
          </>
        )}
        {!role && (
          <>
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
      <div className="auth-actions">
        {user ? (
          <>
            <span className="text-sm text-slate-600">Hello, {user.name}</span>
            <button onClick={onLogout} className="btn btn-primary px-4 py-2">
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="btn btn-primary px-4 py-2">Login</Link>
        )}
      </div>
    </nav>
  );
}