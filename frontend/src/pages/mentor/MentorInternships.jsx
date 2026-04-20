import { useEffect, useState } from 'react';
import { internshipAPI } from '../../services/api';
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2, X } from 'lucide-react';

const empty = { title: '', description: '', company: '', requiredSkills: '', duration: '', stipend: '', location: 'Remote', openings: 1, type: 'internship' };

export default function MentorInternships() {
  const [internships, setInternships] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    internshipAPI.getMy().then(res => setInternships(res.data)).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...form, requiredSkills: form.requiredSkills.split(',').map(s => s.trim()).filter(Boolean) };
    try {
      if (editing) {
        const res = await internshipAPI.update(editing, data);
        setInternships(prev => prev.map(i => i._id === editing ? res.data : i));
        toast.success('Updated!');
      } else {
        const res = await internshipAPI.create(data);
        setInternships(prev => [res.data, ...prev]);
        toast.success('Posted!');
      }
      setShowForm(false); setForm(empty); setEditing(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const handleEdit = (i) => {
    setForm({ ...i, requiredSkills: i.requiredSkills?.join(', ') || '' });
    setEditing(i._id); setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this internship?')) return;
    await internshipAPI.remove(id);
    setInternships(prev => prev.filter(i => i._id !== id));
    toast.success('Deleted');
  };

  if (loading) return <div className="spinner" />;

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-bold" style={{ fontSize: '1.4rem' }}>My Internship Postings</h2>
        <button className="btn btn-primary" onClick={() => { setShowForm(true); setForm(empty); setEditing(null); }}>
          <Plus size={16} /> Post Internship
        </button>
      </div>

      {showForm && (
        <div className="card mb-3">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold">{editing ? 'Edit' : 'New'} Internship</h3>
            <button className="nav-icon-btn" onClick={() => setShowForm(false)}><X size={16} /></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="grid-2 gap-2 mb-2">
              <div><label className="label">Title *</label><input className="input" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></div>
              <div><label className="label">Company *</label><input className="input" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} required /></div>
              <div><label className="label">Duration</label><input className="input" placeholder="3 months" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} /></div>
              <div><label className="label">Stipend</label><input className="input" placeholder="₹10,000/month" value={form.stipend} onChange={e => setForm({ ...form, stipend: e.target.value })} /></div>
              <div><label className="label">Location</label><input className="input" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} /></div>
              <div><label className="label">Openings</label><input className="input" type="number" min={1} value={form.openings} onChange={e => setForm({ ...form, openings: e.target.value })} /></div>
            </div>
            <div className="mb-2"><label className="label">Required Skills (comma separated)</label><input className="input" placeholder="React, Node.js, MongoDB" value={form.requiredSkills} onChange={e => setForm({ ...form, requiredSkills: e.target.value })} /></div>
            <div className="mb-3"><label className="label">Description *</label><textarea className="input" rows={4} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required style={{ resize: 'vertical' }} /></div>
            <div className="flex gap-2">
              <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Post'}</button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {internships.map(i => (
          <div key={i._id} className="card">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold">{i.title}</h3>
                <p className="text-sm text-muted">{i.company} · {i.location} · {i.duration}</p>
                <div className="flex gap-1 mt-1" style={{ flexWrap: 'wrap' }}>
                  {i.requiredSkills?.map(s => <span key={s} className="tag">{s}</span>)}
                </div>
              </div>
              <div className="flex gap-1 items-center">
                <span className={`badge ${i.isActive ? 'badge-success' : 'badge-danger'}`}>{i.isActive ? 'Active' : 'Closed'}</span>
                <button className="btn btn-secondary" style={{ padding: '0.4rem' }} onClick={() => handleEdit(i)}><Edit size={14} /></button>
                <button className="btn btn-danger" style={{ padding: '0.4rem' }} onClick={() => handleDelete(i._id)}><Trash2 size={14} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
