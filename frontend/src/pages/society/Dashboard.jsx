import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export function SocietyDashboard() {
  const { user } = useAuth();

  if (!user || user.role !== 'society') {
    return null;
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Society Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="card">
          <h3>Society Members</h3>
          <p>View registered workers</p>
          <Link to "/society/workers" className="btn btn-primary mt-3 w-block">View Members</Link>
        </div>
        
        <div className="card">
          <h3>Job History</h3>
          <p>View completed jobs</p>
          <Link to "/society/jobs" className="btn btn-secondary mt-3 w-block">View History</Link>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <h3>Total Jobs</h3>
          <p>0 this quarter</p>
        </div>
        
        <div className="card">
          <h3>Worker Utilization</h3>
          <p>0% currently active</p>
        </div>
        
        <div className="card">
          <h3>Revenue</h3>
          <p>₹0 this month</p>
        </div>
      </div>
    </div>
  );
}