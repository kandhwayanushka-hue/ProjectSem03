import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check for demo credentials
    const demoUsers = {
      'customer@demo.coop': { id: 'CUST-001', name: 'Rajesh Kumar', role: 'customer', password: 'password123' },
      'worker@demo.coop': { id: 'WRK-001', name: 'Worker Demo 01', role: 'worker', password: 'password123' },
      'society@demo.coop': { id: 'SOC-001', name: 'Society Admin', role: 'society', password: 'password123' }
    };

    const user = demoUsers[formData.email];

    if (user && user.password === formData.password) {
      login(user);
      navigate(`/${user.role}`);
    } else {
      setError('Invalid email or password. Use demo credentials: customer01@demo.coop / password123');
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
            placeholder="your@email.com"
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
        
        <button type="submit" className="btn btn-primary w-full py-3">
          Sign In
        </button>
      </form>
      
      <p className="mt-6 text-center text-sm">
        Don't have an account? <a href="/register" onClick={(e) => e.preventDefault()}>Register here</a>
      </p>
    </div>
  );
}