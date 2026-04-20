import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { internshipAPI, applicationAPI } from '../../services/api';
import { Briefcase, Users, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MentorDashboard() {
  const { user } = useAuth();
  const [internships, setInternships] = useState([]);
  const [allApps, setAllApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    internshipAPI.getMy().then(async (res) => {
      setInternships(res.data);
      const apps = await Promise.all(res.data.map(i => applicationAPI.getForInternship(i._id)));
      setAllApps(apps.flatMap(a => a.data));
    }).finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Active Postings', value: internships.filter(i => i.isActive).length, icon: Briefcase, color: '#6366f1' },
    { label: 'Total Applications', value: allApps.length, icon: Users, color: '#f59e0b' },
    { label: 'Shortlisted', value: allApps.filter(a => a.status === 'shortlisted').length, icon: Clock, color: '#3b82f6' },
    { label: 'Accepted', value: allApps.filter(a => a.status === 'accepted').length, icon: CheckCircle, color: '#10b981' },
  ];

  if (loading) return <div className="spinner" />;

  return (
    <div>
      <div className="card mb-3" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(99,102,241,0.05))' }}>
        <div className="flex items-center gap-2">
          <div className="avatar" style={{ width: 52, height: 52, fontSize: '1.3rem' }}>{user?.name[0]}</div>
          <div>
            <h2 className="font-bold" style={{ fontSize: '1.2rem' }}>Welcome, {user?.name}!</h2>
            <p className="text-muted text-sm">{user?.designation} at {user?.company || 'Your Company'}</p>
          </div>
        </div>
      </div>

      <div className="grid-4 mb-3">
        {stats.map(s => (
          <div key={s.label} className="card">
            <div style={{ background: s.color + '22', color: s.color, width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem' }}>
              <s.icon size={20} />
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>{s.value}</div>
            <div className="text-muted text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold">My Internships</h3>
            <Link to="/mentor/internships" className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>+ Post New</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {internships.slice(0, 5).map(i => (
              <div key={i._id} className="card" style={{ padding: '0.75rem 1rem' }}>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-sm">{i.title}</p>
                    <p className="text-xs text-muted">{i.requiredSkills?.slice(0, 3).join(', ')}</p>
                  </div>
                  <span className={`badge ${i.isActive ? 'badge-success' : 'badge-danger'}`}>{i.isActive ? 'Active' : 'Closed'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Recent Applications</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {allApps.slice(0, 5).map(a => (
              <div key={a._id} className="card" style={{ padding: '0.75rem 1rem' }}>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-sm">{a.student?.name}</p>
                    <p className="text-xs text-muted">{a.student?.education}</p>
                  </div>
                  <span className={`badge badge-${a.status === 'accepted' ? 'success' : a.status === 'rejected' ? 'danger' : a.status === 'shortlisted' ? 'warning' : 'primary'}`}>
                    {a.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
