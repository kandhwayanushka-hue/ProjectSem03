import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export function CustomerDashboard() {
  const { user } = useAuth();

  if (!user || user.role !== 'customer') {
    return null;
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Customer Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="card">
          <h3>My Bookings</h3>
          <p>View all your service requests</p>
          <Link to="/customer/jobs" className="btn btn-primary mt-3 w-block">View Bookings</Link>
        </div>
        
        <div className="card">
          <h3>Book New Service</h3>
          <p>Create a new service request</p>
          <Link to="/customer/book" className="btn btn-secondary mt-3 w-block">Book Service</Link>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <h3>Upcoming</h3>
          <p>0 jobs</p>
        </div>
        
        <div className="card">
          <h3>Completed</h3>
          <p>0 jobs</p>
        </div>
        
        <div className="card">
          <h3>Rating</h3>
          <p>Give feedback</p>
        </div>
      </div>
    </div>
  );
}