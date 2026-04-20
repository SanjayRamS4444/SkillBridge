import { useEffect, useState } from 'react';
import { adminAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { Trash2, CheckCircle, Search } from 'lucide-react';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [role, setRole] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    const res = await adminAPI.getUsers(role || undefined);
    setUsers(res.data);
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, [role]);

  const approve = async (id) => {
    await adminAPI.approveUser(id);
    setUsers(prev => prev.map(u => u._id === id ? { ...u, isApproved: true, isVerified: true } : u));
    toast.success('User approved');
  };

  const remove = async (id) => {
    if (!confirm('Delete this user?')) return;
    await adminAPI.deleteUser(id);
    setUsers(prev => prev.filter(u => u._id !== id));
    toast.success('User deleted');
  };

  const filtered = users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h2 className="font-bold mb-3" style={{ fontSize: '1.4rem' }}>User Management</h2>
      <div className="flex gap-2 mb-3" style={{ flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text2)' }} />
          <input className="input" style={{ paddingLeft: '2.2rem' }} placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['', 'student', 'mentor', 'admin'].map(r => (
          <button key={r} onClick={() => setRole(r)} className={`btn ${role === r ? 'btn-primary' : 'btn-outline'}`} style={{ fontSize: '0.8rem' }}>
            {r || 'All'}
          </button>
        ))}
      </div>

      {loading ? <div className="spinner" /> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {filtered.map(u => (
            <div key={u._id} className="card" style={{ padding: '0.75rem 1rem' }}>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="avatar" style={{ width: 36, height: 36, fontSize: '0.9rem' }}>{u.name[0]}</div>
                  <div>
                    <p className="font-semibold text-sm">{u.name}</p>
                    <p className="text-xs text-muted">{u.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="badge badge-primary">{u.role}</span>
                  {u.isVerified ? <span className="badge badge-success">Verified</span> : <span className="badge badge-warning">Unverified</span>}
                  {!u.isApproved && u.role === 'mentor' && (
                    <button className="btn btn-success" style={{ padding: '0.3rem 0.7rem', fontSize: '0.78rem' }} onClick={() => approve(u._id)}>
                      <CheckCircle size={13} /> Approve
                    </button>
                  )}
                  <button className="btn btn-danger" style={{ padding: '0.3rem 0.5rem' }} onClick={() => remove(u._id)}>
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
