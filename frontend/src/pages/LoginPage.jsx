import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/client';

const LOCAL_DEMO_USERS = {
  'customer@demo.coop': { id: 'CUST-001', name: 'Rajesh Kumar', role: 'customer', password: 'password123' },
  'worker@demo.coop': { id: 'WRK-001', name: 'Worker Demo 01', role: 'worker', password: 'password123' },
  'society@demo.coop': { id: 'SOC-001', name: 'Central Metro Society', role: 'society', password: 'password123' },
};

export function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Try backend API first (Render backend URL via VITE_API_URL)
      const data = await api.login(formData.email, formData.password);
      if (data.token) localStorage.setItem('authToken', data.token);
      login(data.user);
      navigate(`/${data.user.role}`);
    } catch (apiError) {
      // Fallback to local demo credentials if backend is unreachable
      const demo = LOCAL_DEMO_USERS[formData.email];
      if (demo && demo.password === formData.password) {
        const { password, ...user } = demo;
        login(user);
        navigate(`/${user.role}`);
      } else {
        setError('Invalid email or password. Demo: customer@demo.coop / password123');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6">Login</h2>

      {error && <div className="mb-4 p-3 bg-red-100 text-red-800 rounded">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="customer@demo.coop"
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="••••••••"
          />
        </div>

        <button type="submit" disabled={loading} className="btn btn-primary w-block py-3">
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <div className="mt-6 text-sm text-slate-600 space-y-1">
        <p className="font-semibold">Demo credentials (password: password123):</p>
        <p>Customer: customer@demo.coop</p>
        <p>Worker: worker@demo.coop</p>
        <p>Society Admin: society@demo.coop</p>
      </div>

      <p className="mt-6 text-center text-sm">
        Don't have an account? <Link to="/register" className="text-red-600 underline">Register here</Link>
      </p>
    </div>
  );
}