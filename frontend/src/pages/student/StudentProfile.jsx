import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { Link, Save } from 'lucide-react';

const SKILLS = ['JavaScript', 'Python', 'React', 'Node.js', 'Java', 'C++', 'Machine Learning', 'Data Science', 'UI/UX', 'SQL', 'MongoDB', 'AWS', 'Docker', 'Git'];

export default function StudentProfile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    education: user?.education || '',
    githubUrl: user?.githubUrl || '',
    linkedinUrl: user?.linkedinUrl || '',
    skills: user?.skills || [],
    interests: user?.interests || [],
  });
  const [saving, setSaving] = useState(false);

  const toggleSkill = (skill) => {
    setForm(f => ({
      ...f,
      skills: f.skills.includes(skill) ? f.skills.filter(s => s !== skill) : [...f.skills, skill],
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
      <h2 className="font-bold mb-3" style={{ fontSize: '1.4rem' }}>My Profile</h2>
      <div className="card mb-3">
        <div className="flex items-center gap-3 mb-3">
          <div className="avatar" style={{ width: 64, height: 64, fontSize: '1.5rem' }}>{user?.name[0]}</div>
          <div>
            <p className="font-bold" style={{ fontSize: '1.1rem' }}>{user?.name}</p>
            <p className="text-sm text-muted">{user?.email}</p>
            <div className="flex gap-1 mt-1">
              <span className="badge badge-primary">{user?.role}</span>
              {user?.points > 0 && <span className="badge badge-warning">⭐ {user.points} pts</span>}
            </div>
          </div>
        </div>
        <div className="grid-2 gap-2">
          <div>
            <label className="label">Full Name</label>
            <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="label">Education</label>
            <input className="input" placeholder="B.Tech CSE, XYZ University" value={form.education} onChange={e => setForm({ ...form, education: e.target.value })} />
          </div>
          <div>
            <label className="label"><Link size={13} style={{ display: 'inline' }} /> GitHub URL</label>
            <input className="input" placeholder="https://github.com/username" value={form.githubUrl} onChange={e => setForm({ ...form, githubUrl: e.target.value })} />
          </div>
          <div>
            <label className="label"><Link size={13} style={{ display: 'inline' }} /> LinkedIn URL</label>
            <input className="input" placeholder="https://linkedin.com/in/username" value={form.linkedinUrl} onChange={e => setForm({ ...form, linkedinUrl: e.target.value })} />
          </div>
        </div>
        <div className="mt-2">
          <label className="label">Bio</label>
          <textarea className="input" rows={3} placeholder="Tell mentors about yourself..." value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} style={{ resize: 'vertical' }} />
        </div>
      </div>

      <div className="card mb-3">
        <h3 className="font-semibold mb-2">Skills</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {SKILLS.map(s => (
            <button key={s} onClick={() => toggleSkill(s)}
              className={`btn ${form.skills.includes(s) ? 'btn-primary' : 'btn-outline'}`}
              style={{ padding: '0.3rem 0.75rem', fontSize: '0.8rem' }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {user?.badges?.length > 0 && (
        <div className="card mb-3">
          <h3 className="font-semibold mb-2">Badges</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {user.badges.map((b, i) => <span key={i} className="badge badge-warning">🏆 {b.name}</span>)}
          </div>
        </div>
      )}

      <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
        <Save size={16} />{saving ? 'Saving...' : 'Save Profile'}
      </button>
    </div>
  );
}
