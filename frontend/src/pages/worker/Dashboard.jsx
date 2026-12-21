import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export function WorkerDashboard() {
  const { user } = useAuth();

  if (!user || user.role !== 'worker') {
    return null;
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Worker Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="card">
          <h3>Available Jobs</h3>
          <p>View jobs allocated to you</p>
          <Link to="/worker/jobs" className="btn btn-primary mt-3 w-block">View Jobs</Link>
        </div>
        
        <div className="card">
          <h3>My Profile</h3>
          <p>Update your skills and availability</p>
          <Link to "/worker/profile" className="btn btn-secondary mt-3 w-block">Edit Profile</Link>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <h3>Online Status</h3>
          <button 
            onClick={() => console.log('Toggle online status')}
            className="btn btn-primary w-full py-2">
            I'm Online
          </button>
        </div>
        
        <div className="card">
          <h3>Earnings</h3>
          <p>₹0 this month</p>
        </div>
        
        <div className="card">
          <h3>Ratings</h3>
          <p>4.5/5.0</p>
        </div>
      </div>
    </div>
  );
}