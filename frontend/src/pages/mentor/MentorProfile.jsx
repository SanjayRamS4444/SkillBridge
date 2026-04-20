import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { Save } from 'lucide-react';

const EXPERTISE = ['JavaScript', 'Python', 'React', 'Node.js', 'Java', 'Machine Learning', 'Data Science', 'UI/UX', 'DevOps', 'Cloud', 'Mobile', 'Blockchain'];

export default function MentorProfile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    company: user?.company || '',
    designation: user?.designation || '',
    linkedinUrl: user?.linkedinUrl || '',
    expertise: user?.expertise || [],
  });
  const [saving, setSaving] = useState(false);

  const toggleExpertise = (e) => {
    setForm(f => ({
      ...f,
      expertise: f.expertise.includes(e) ? f.expertise.filter(x => x !== e) : [...f.expertise, e],
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await authAPI.updateProfile(form);
      updateUser(res.data);
      toast.success('Profile updated!');
    } catch {
      toast.error('Failed to update');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: 700 }}>
      <h2 className="font-bold mb-3" style={{ fontSize: '1.4rem' }}>Mentor Profile</h2>
      <div className="card mb-3">
        <div className="flex items-center gap-3 mb-3">
          <div className="avatar" style={{ width: 64, height: 64, fontSize: '1.5rem' }}>{user?.name[0]}</div>
          <div>
            <p className="font-bold" style={{ fontSize: '1.1rem' }}>{user?.name}</p>
            <p className="text-sm text-muted">{user?.email}</p>
            {user?.rating > 0 && <p className="text-sm">⭐ {user.rating.toFixed(1)} ({user.totalRatings} ratings)</p>}
          </div>
        </div>
        <div className="grid-2 gap-2">
          <div><label className="label">Full Name</label><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="label">Company</label><input className="input" placeholder="Google, Startup, etc." value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} /></div>
          <div><label className="label">Designation</label><input className="input" placeholder="Senior Engineer" value={form.designation} onChange={e => setForm({ ...form, designation: e.target.value })} /></div>
          <div><label className="label">LinkedIn</label><input className="input" placeholder="https://linkedin.com/in/..." value={form.linkedinUrl} onChange={e => setForm({ ...form, linkedinUrl: e.target.value })} /></div>
        </div>
        <div className="mt-2"><label className="label">Bio</label><textarea className="input" rows={3} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} style={{ resize: 'vertical' }} /></div>
      </div>
      <div className="card mb-3">
        <h3 className="font-semibold mb-2">Areas of Expertise</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {EXPERTISE.map(e => (
            <button key={e} onClick={() => toggleExpertise(e)}
              className={`btn ${form.expertise.includes(e) ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '0.3rem 0.75rem', fontSize: '0.8rem' }}>
              {e}
            </button>
          ))}
        </div>
      </div>
      <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
        <Save size={16} />{saving ? 'Saving...' : 'Save Profile'}
      </button>
    </div>
  );
}
