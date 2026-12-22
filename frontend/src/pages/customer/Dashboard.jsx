import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/client';

export function CustomerDashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');
  const [form, setForm] = useState({
    title: '',
    description: '',
    serviceCategory: 'Plumbing',
    urgency: 'normal',
    budget: 500,
  });

  const loadJobs = async () => {
    try {
      const data = await api.getCustomerJobs();
      setJobs(data.jobs || []);
    } catch (err) {
      setNotice('Backend not reachable yet — showing demo data.');
      setJobs([
        {
          id: 'JOB-DEMO-001',
          title: 'Kitchen tap leakage',
          serviceCategory: 'Plumbing',
          status: 'REQUESTED',
          budget: 500,
          description: 'Kitchen tap is leaking continuously since morning',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    setNotice('');
    try {
      await api.createJob({ ...form, budget: Number(form.budget) });
      setNotice('Job created successfully!');
      setForm({ title: '', description: '', serviceCategory: 'Plumbing', urgency: 'normal', budget: 500 });
      await loadJobs();
    } catch (err) {
      setNotice(err.message || 'Could not create job. Check backend connection.');
    }
  };

  if (!user || user.role !== 'customer') return null;

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Customer Dashboard</h2>
      {notice && <div className="mb-4 p-3 bg-blue-50 text-blue-800 rounded">{notice}</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="card">
          <h3>Total Jobs</h3>
          <p className="text-2xl font-bold">{jobs.length}</p>
        </div>
        <div className="card">
          <h3>Active</h3>
          <p className="text-2xl font-bold">
            {jobs.filter((j) => j.status === 'REQUESTED' || j.status === 'MATCHED').length}
          </p>
        </div>
        <div className="card">
          <h3>Completed</h3>
          <p className="text-2xl font-bold">{jobs.filter((j) => j.status === 'COMPLETED').length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Book a New Service</h3>
          <form onSubmit={handleCreateJob} className="space-y-3">
            <div className="form-group">
              <label>Title</label>
              <input name="title" value={form.title} onChange={handleChange} required placeholder="e.g. Kitchen tap leakage" />
            </div>
            <div className="form-group">
              <label>Describe the problem</label>
              <input name="description" value={form.description} onChange={handleChange} required placeholder="Describe the issue" />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select name="serviceCategory" value={form.serviceCategory} onChange={handleChange}>
                <option>Plumbing</option>
                <option>Electrical</option>
                <option>Househelp</option>
                <option>Beauty &amp; Spa</option>
                <option>Cleaning</option>
              </select>
            </div>
            <div className="form-group">
              <label>Urgency</label>
              <select name="urgency" value={form.urgency} onChange={handleChange}>
                <option value="normal">Normal</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="form-group">
              <label>Budget (₹)</label>
              <input type="number" name="budget" value={form.budget} onChange={handleChange} min="100" />
            </div>
            <button type="submit" className="btn btn-primary w-block">Book Service</button>
          </form>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">My Bookings</h3>
          {loading ? (
            <p>Loading jobs...</p>
          ) : jobs.length === 0 ? (
            <p className="text-slate-500">No bookings yet. Create your first service request.</p>
          ) : (
            <div className="space-y-3">
              {jobs.map((job) => (
                <div key={job.id} className="border rounded p-3">
                  <div className="flex justify-between items-start gap-2">
                    <strong>{job.title}</strong>
                    <span className="text-xs bg-slate-100 rounded px-2 py-1">{job.status}</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1">{job.description}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {job.serviceCategory} • ₹{job.budget}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}