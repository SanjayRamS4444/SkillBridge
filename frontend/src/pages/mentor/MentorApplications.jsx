import { useEffect, useState } from 'react';
import { internshipAPI, applicationAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { ExternalLink, Star } from 'lucide-react';

export default function MentorApplications() {
  const [internships, setInternships] = useState([]);
  const [selected, setSelected] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [feedback, setFeedback] = useState({});

  useEffect(() => {
    internshipAPI.getMy().then(res => { setInternships(res.data); if (res.data[0]) loadApps(res.data[0]._id); })
      .finally(() => setLoading(false));
  }, []);

  const loadApps = async (id) => {
    setSelected(id);
    const res = await applicationAPI.getForInternship(id);
    setApplications(res.data);
  };

  const updateStatus = async (appId, status, extra = {}) => {
    setUpdating(appId);
    try {
      const res = await applicationAPI.updateStatus(appId, { status, ...extra, ...feedback[appId] });
      setApplications(prev => prev.map(a => a._id === appId ? res.data : a));
      toast.success(`Status updated to ${status}`);
    } catch {
      toast.error('Failed to update');
    } finally {
      setUpdating(null);
    }
  };

  if (loading) return <div className="spinner" />;

  return (
    <div>
      <h2 className="font-bold mb-3" style={{ fontSize: '1.4rem' }}>Applications</h2>
      <div className="flex gap-2 mb-3" style={{ flexWrap: 'wrap' }}>
        {internships.map(i => (
          <button key={i._id} onClick={() => loadApps(i._id)}
            className={`btn ${selected === i._id ? 'btn-primary' : 'btn-outline'}`}
            style={{ fontSize: '0.8rem' }}>
            {i.title}
          </button>
        ))}
      </div>

      {applications.length === 0 ? (
        <div className="card text-muted">No applications yet for this internship.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {applications.map(app => (
            <div key={app._id} className="card">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <div className="avatar">{app.student?.name?.[0]}</div>
                  <div>
                    <p className="font-semibold">{app.student?.name}</p>
                    <p className="text-xs text-muted">{app.student?.education}</p>
                  </div>
                </div>
                <span className={`badge badge-${app.status === 'accepted' ? 'success' : app.status === 'rejected' ? 'danger' : app.status === 'shortlisted' ? 'warning' : 'primary'}`}>
                  {app.status}
                </span>
              </div>

              <div className="flex gap-1 mb-2" style={{ flexWrap: 'wrap' }}>
                {app.student?.skills?.map(s => <span key={s} className="tag">{s}</span>)}
              </div>

              {app.student?.bio && <p className="text-sm text-muted mb-2">{app.student.bio}</p>}

              <div className="flex gap-2 mb-2">
                {app.student?.githubUrl && (
                  <a href={app.student.githubUrl} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.3rem 0.7rem', fontSize: '0.78rem' }}>
                    <ExternalLink size={13} /> GitHub
                  </a>
                )}
              </div>

              {app.coverLetter && (
                <div style={{ background: 'var(--bg3)', borderRadius: 8, padding: '0.75rem', marginBottom: '0.75rem' }}>
                  <p className="text-xs text-muted mb-1">Cover Letter</p>
                  <p className="text-sm">{app.coverLetter}</p>
                </div>
              )}

              <div className="grid-2 gap-2 mb-2">
                <div>
                  <label className="label">Feedback</label>
                  <input className="input" placeholder="Write feedback..." value={feedback[app._id]?.feedback || ''}
                    onChange={e => setFeedback(f => ({ ...f, [app._id]: { ...f[app._id], feedback: e.target.value } }))} />
                </div>
                <div>
                  <label className="label">Rating (1-5)</label>
                  <input className="input" type="number" min={1} max={5} placeholder="5"
                    value={feedback[app._id]?.rating || ''}
                    onChange={e => setFeedback(f => ({ ...f, [app._id]: { ...f[app._id], rating: parseInt(e.target.value) } }))} />
                </div>
              </div>

              <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                <button className="btn btn-success" style={{ fontSize: '0.8rem' }} disabled={updating === app._id}
                  onClick={() => updateStatus(app._id, 'accepted')}>Accept</button>
                <button className="btn btn-secondary" style={{ fontSize: '0.8rem', background: 'rgba(245,158,11,0.2)', color: 'var(--warning)' }} disabled={updating === app._id}
                  onClick={() => updateStatus(app._id, 'shortlisted')}>Shortlist</button>
                <button className="btn btn-danger" style={{ fontSize: '0.8rem' }} disabled={updating === app._id}
                  onClick={() => updateStatus(app._id, 'rejected')}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
