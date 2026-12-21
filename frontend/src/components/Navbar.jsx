import React from 'react';
import { useAuth } from '../context/AuthContext';

export function Navbar({ role = null, onLogout }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <nav className="navbar">
        <div className="logo">Loading...</div>
      </nav>
    );
  }

  return (
    <nav className="navbar">
      <div className="logo">Sahakar Gig</div>
      <div className="nav-links">
        {role === 'customer' && (
          <a href="/customer">My Dashboard</a>
          <a href="/jobs">My Jobs</a>
        )}
        {role === 'worker' && (
          <a href="/worker">Worker Dashboard</a>
          <a href="/jobs">Available Jobs</a>
        )}
        {role === 'society' && (
          <a href="/society">Society Dashboard</a>
          <a href="/workers">Worker Management</a>
        )}
        {!role && (
          <Link to="/">Home</Link>
        )}
      </div>
      <div className="auth-actions">
        {user ? (
          <>
            <span className="mr-2">Hello, {user.name}</span>
            <button onClick={onLogout} className="btn btn-primary px-4 py-2">
              Logout
            </button>
          </>
        ) : (
          <>
            <button onClick={() => console.log('Login')} className="btn btn-primary px-4 py-2">Login</button>
          </>
        )}
      </div>
    </nav>
  );
}