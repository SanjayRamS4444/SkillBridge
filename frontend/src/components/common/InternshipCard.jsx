import { MapPin, Clock, DollarSign, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import './InternshipCard.css';

export default function InternshipCard({ internship, matchScore }) {
  return (
    <div className="internship-card card">
      <div className="flex justify-between items-center mb-2">
        <h3 className="internship-title">{internship.title}</h3>
        {matchScore !== undefined && (
          <span className="badge badge-success">{Math.round(matchScore * 100)}% match</span>
        )}
      </div>
      <p className="text-sm text-muted mb-2">{internship.company}</p>
      <p className="internship-desc text-sm text-muted">{internship.description?.slice(0, 100)}...</p>
      <div className="internship-meta mt-2">
        {internship.location && <span className="meta-item"><MapPin size={13} />{internship.location}</span>}
        {internship.duration && <span className="meta-item"><Clock size={13} />{internship.duration}</span>}
        {internship.stipend && <span className="meta-item"><DollarSign size={13} />{internship.stipend}</span>}
      </div>
      <div className="internship-skills mt-2">
        {internship.requiredSkills?.slice(0, 4).map(s => <span key={s} className="tag">{s}</span>)}
      </div>
      <div className="flex justify-between items-center mt-3">
        <div className="flex items-center gap-1 text-xs text-muted">
          <div className="avatar" style={{ width: 24, height: 24, fontSize: '0.65rem' }}>
            {internship.mentor?.name?.[0]}
          </div>
          {internship.mentor?.name}
        </div>
        <Link to={`/internships/${internship._id}`} className="btn btn-primary" style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem' }}>
          View
        </Link>
      </div>
    </div>
  );
}
