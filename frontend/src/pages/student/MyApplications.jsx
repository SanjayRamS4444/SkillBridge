import { useEffect, useState } from 'react';
import { applicationAPI } from '../../services/api';
import { Calendar, MessageSquare } from 'lucide-react';

const statusColors = { pending: 'primary', shortlisted: 'warning', accepted: 'success', rejected: 'danger' };

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    applicationAPI.getMy().then(res => setApplications(res.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner" />;

  return (
    <div>
      <h2 className="font-bold mb-3" style={{ fontSize: '1.4rem' }}>My Applications</h2>
      {applications.length === 0 ? (
        <div className="card text-muted">You haven't applied to any internships yet.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {applications.map(app => (
            <div key={app._id} className="card">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">{app.internship?.title}</h3>
                  <p className="text-sm text-muted">{app.internship?.company} · {app.internship?.location}</p>
                </div>
                <span className={`badge badge-${statusColors[app.status]}`}>{app.status}</span>
              </div>
              <div className="flex gap-3 mt-2" style={{ flexWrap: 'wrap' }}>
                {app.internship?.stipend && <span className="text-xs text-muted">💰 {app.internship.stipend}</span>}
                {app.internship?.duration && <span className="text-xs text-muted">⏱ {app.internship.duration}</span>}
                <span className="text-xs text-muted">Applied {new Date(app.createdAt).toLocaleDateString()}</span>
              </div>
              {app.interviewDate && (
                <div className="flex items-center gap-1 mt-2 text-sm" style={{ color: 'var(--warning)' }}>
                  <Calendar size={14} /> Interview: {new Date(app.interviewDate).toLocaleString()}
                </div>
              )}
              {app.feedback && (
                <div className="mt-2" style={{ background: 'var(--bg3)', borderRadius: 8, padding: '0.75rem' }}>
                  <p className="text-xs text-muted mb-1 flex items-center gap-1"><MessageSquare size={12} /> Mentor Feedback</p>
                  <p className="text-sm">{app.feedback}</p>
                  {app.rating && <p className="text-xs text-muted mt-1">Rating: {'⭐'.repeat(app.rating)}</p>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
