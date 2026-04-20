import { useEffect, useState } from 'react';
import { adminAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { ToggleLeft, ToggleRight } from 'lucide-react';

export default function AdminInternships() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getInternships().then(res => setInternships(res.data)).finally(() => setLoading(false));
  }, []);

  const toggle = async (id) => {
    const res = await adminAPI.toggleInternship(id);
    setInternships(prev => prev.map(i => i._id === id ? res.data : i));
    toast.success('Status toggled');
  };

  if (loading) return <div className="spinner" />;

  return (
    <div>
      <h2 className="font-bold mb-3" style={{ fontSize: '1.4rem' }}>All Internships</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {internships.map(i => (
          <div key={i._id} className="card" style={{ padding: '0.75rem 1rem' }}>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold text-sm">{i.title}</p>
                <p className="text-xs text-muted">{i.company} · by {i.mentor?.name}</p>
                <div className="flex gap-1 mt-1" style={{ flexWrap: 'wrap' }}>
                  {i.requiredSkills?.slice(0, 3).map(s => <span key={s} className="tag">{s}</span>)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`badge ${i.isActive ? 'badge-success' : 'badge-danger'}`}>{i.isActive ? 'Active' : 'Inactive'}</span>
                <button className="btn btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.78rem' }} onClick={() => toggle(i._id)}>
                  {i.isActive ? <ToggleRight size={16} color="var(--success)" /> : <ToggleLeft size={16} />}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
