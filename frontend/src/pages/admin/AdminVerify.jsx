import { useEffect, useState } from 'react';
import { adminAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { CheckCircle, XCircle } from 'lucide-react';

export default function AdminVerify() {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getUsers('mentor').then(res => {
      setMentors(res.data.filter(m => !m.isApproved));
    }).finally(() => setLoading(false));
  }, []);

  const approve = async (id) => {
    await adminAPI.approveUser(id);
    setMentors(prev => prev.filter(m => m._id !== id));
    toast.success('Mentor approved!');
  };

  const reject = async (id) => {
    await adminAPI.deleteUser(id);
    setMentors(prev => prev.filter(m => m._id !== id));
    toast.success('Mentor rejected');
  };

  if (loading) return <div className="spinner" />;

  return (
    <div style={{ maxWidth: 700 }}>
      <h2 className="font-bold mb-3" style={{ fontSize: '1.4rem' }}>Mentor Verification</h2>
      {mentors.length === 0 ? (
        <div className="card text-muted">No pending verifications 🎉</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {mentors.map(m => (
            <div key={m._id} className="card">
              <div className="flex items-center gap-3 mb-2">
                <div className="avatar" style={{ width: 48, height: 48 }}>{m.name[0]}</div>
                <div>
                  <p className="font-semibold">{m.name}</p>
                  <p className="text-sm text-muted">{m.email}</p>
                  {m.company && <p className="text-sm">{m.designation} at {m.company}</p>}
                </div>
              </div>
              {m.bio && <p className="text-sm text-muted mb-2">{m.bio}</p>}
              <div className="flex gap-1 mb-3" style={{ flexWrap: 'wrap' }}>
                {m.expertise?.map(e => <span key={e} className="tag">{e}</span>)}
              </div>
              <div className="flex gap-2">
                <button className="btn btn-success" onClick={() => approve(m._id)}><CheckCircle size={15} /> Approve</button>
                <button className="btn btn-danger" onClick={() => reject(m._id)}><XCircle size={15} /> Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
