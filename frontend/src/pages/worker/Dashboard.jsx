import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/client';

export function WorkerDashboard() {
  const { user } = useAuth();
  const [online, setOnline] = useState(false);
  const [workers, setWorkers] = useState([]);
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.getWorkers();
        setWorkers(data.workers || []);
      } catch (err) {
        setNotice('Backend not reachable yet — showing demo data.');
        setWorkers([
          { id: 'WRK-001', name: 'Worker Demo 01', primarySkill: 'Plumbing', isOnline: true, rating: 4.5 },
          { id: 'WRK-002', name: 'Worker Demo 02', primarySkill: 'Electrical', isOnline: false, rating: 4.2 },
        ]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const toggleOnline = async () => {
    const next = !online;
    try {
      await api.updateWorkerStatus(next);
      setOnline(next);
      setNotice(`Status updated: ${next ? 'Online' : 'Offline'}`);
    } catch (err) {
      setOnline(next);
      setNotice('Saved locally (backend not reachable).');
    }
  };

  if (!user || user.role !== 'worker') return null;

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Worker Dashboard</h2>
      {notice && <div className="mb-4 p-3 bg-blue-50 text-blue-800 rounded">{notice}</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="card">
          <h3>Online Status</h3>
          <button onClick={toggleOnline} className={`btn w-block py-2 ${online ? 'btn-success' : 'btn-primary'}`}>
            {online ? "I'm Online" : "I'm Offline — Go Online"}
          </button>
        </div>
        <div className="card">
          <h3>Earnings</h3>
          <p className="text-2xl font-bold">₹0</p>
          <p className="text-sm text-slate-500">this month</p>
        </div>
        <div className="card">
          <h3>Rating</h3>
          <p className="text-2xl font-bold">4.5 / 5.0</p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Registered Workers</h3>
        {loading ? (
          <p>Loading workers...</p>
        ) : workers.length === 0 ? (
          <p className="text-slate-500">No workers registered yet.</p>
        ) : (
          <div className="space-y-3">
            {workers.map((w) => (
              <div key={w.id} className="border rounded p-3 flex justify-between items-center gap-2">
                <div>
                  <strong>{w.name}</strong>
                  <p className="text-sm text-slate-600">{w.primarySkill}</p>
                </div>
                <span className={`text-xs rounded px-2 py-1 ${w.isOnline ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                  {w.isOnline ? 'Online' : 'Offline'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}