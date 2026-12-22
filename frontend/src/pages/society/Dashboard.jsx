import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/client';

export function SocietyDashboard() {
  const { user } = useAuth();
  const [societies, setSocieties] = useState([]);
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.getSocieties();
        setSocieties(data.societies || []);
      } catch (err) {
        setNotice('Backend not reachable yet — showing demo data.');
        setSocieties([
          { id: 'SOC-001', name: 'Central Metro Society', contactPerson: 'Society Admin', verified: true, totalMembers: 0, totalJobs: 0 },
        ]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (!user || user.role !== 'society') return null;

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Society Dashboard</h2>
      {notice && <div className="mb-4 p-3 bg-blue-50 text-blue-800 rounded">{notice}</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="card">
          <h3>Societies</h3>
          <p className="text-2xl font-bold">{societies.length}</p>
        </div>
        <div className="card">
          <h3>Total Jobs</h3>
          <p className="text-2xl font-bold">{societies.reduce((s, x) => s + (x.totalJobs || 0), 0)}</p>
        </div>
        <div className="card">
          <h3>Verified</h3>
          <p className="text-2xl font-bold">{societies.filter((s) => s.verified).length}</p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Registered Societies</h3>
        {loading ? (
          <p>Loading societies...</p>
        ) : societies.length === 0 ? (
          <p className="text-slate-500">No societies registered yet.</p>
        ) : (
          <div className="space-y-3">
            {societies.map((s) => (
              <div key={s.id} className="border rounded p-3 flex justify-between items-center gap-2">
                <div>
                  <strong>{s.name}</strong>
                  <p className="text-sm text-slate-600">Contact: {s.contactPerson}</p>
                </div>
                <span className={`text-xs rounded px-2 py-1 ${s.verified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {s.verified ? 'Verified' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}