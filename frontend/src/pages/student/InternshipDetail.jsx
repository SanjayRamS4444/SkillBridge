import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { internshipAPI, applicationAPI } from '../../services/api';
import { MapPin, Clock, DollarSign, Users, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function InternshipDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [internship, setInternship] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    internshipAPI.getOne(id).then(res => setInternship(res.data));
  }, [id]);

  const handleApply = async () => {
    if (!coverLetter.trim()) return toast.error('Please write a cover letter');
    setApplying(true);
    try {
      await applicationAPI.apply(id, { coverLetter });
      setApplied(true);
      toast.success('Application submitted!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to apply');
    } finally {
      setApplying(false);
    }
  };

  if (!internship) return <div className="spinner" />;

  return (
    <div style={{ maxWidth: 800 }}>
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back
      </button>
      <div className="card mb-3">
        <div className="flex justify-between items-center mb-2">
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{internship.title}</h1>
          <span className={`badge ${internship.isActive ? 'badge-success' : 'badge-danger'}`}>
            {internship.isActive ? 'Active' : 'Closed'}
          </span>
        </div>
        <p className="text-muted mb-3">{internship.company}</p>
        <div className="flex gap-3" style={{ flexWrap: 'wrap', marginBottom: '1rem' }}>
          {internship.location && <span className="flex items-center gap-1 text-sm text-muted"><MapPin size={14} />{internship.location}</span>}
          {internship.duration && <span className="flex items-center gap-1 text-sm text-muted"><Clock size={14} />{internship.duration}</span>}
          {internship.stipend && <span className="flex items-center gap-1 text-sm text-muted"><DollarSign size={14} />{internship.stipend}</span>}
          {internship.openings && <span className="flex items-center gap-1 text-sm text-muted"><Users size={14} />{internship.openings} openings</span>}
        </div>
        <h3 className="font-semibold mb-1">Description</h3>
        <p className="text-sm" style={{ lineHeight: 1.7, color: 'var(--text2)' }}>{internship.description}</p>
        <h3 className="font-semibold mt-3 mb-1">Required Skills</h3>
        <div className="flex gap-1" style={{ flexWrap: 'wrap' }}>
          {internship.requiredSkills?.map(s => <span key={s} className="tag">{s}</span>)}
        </div>
        <div className="flex items-center gap-2 mt-3">
          <div className="avatar" style={{ width: 36, height: 36 }}>{internship.mentor?.name?.[0]}</div>
          <div>
            <p className="text-sm font-semibold">{internship.mentor?.name}</p>
            <p className="text-xs text-muted">{internship.mentor?.designation} at {internship.mentor?.company}</p>
          </div>
        </div>
      </div>

      {!applied ? (
        <div className="card">
          <h3 className="font-semibold mb-2">Apply Now</h3>
          <label className="label">Cover Letter</label>
          <textarea className="input" rows={5} placeholder="Tell us why you're a great fit..."
            value={coverLetter} onChange={e => setCoverLetter(e.target.value)}
            style={{ resize: 'vertical' }} />
          <button className="btn btn-primary mt-2" onClick={handleApply} disabled={applying}>
            {applying ? 'Submitting...' : 'Submit Application'}
          </button>
        </div>
      ) : (
        <div className="card badge-success" style={{ padding: '1rem', textAlign: 'center' }}>
          ✅ Application submitted successfully!
        </div>
      )}
    </div>
  );
}
