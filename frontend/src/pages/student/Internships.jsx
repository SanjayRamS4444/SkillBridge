import { useEffect, useState } from 'react';
import { internshipAPI } from '../../services/api';
import InternshipCard from '../../components/common/InternshipCard';
import { Search, Filter } from 'lucide-react';

export default function Internships() {
  const [internships, setInternships] = useState([]);
  const [search, setSearch] = useState('');
  const [skill, setSkill] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchInternships = async () => {
    setLoading(true);
    try {
      const res = await internshipAPI.getAll({ search, skill });
      setInternships(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchInternships(); }, []);

  const handleSearch = (e) => { e.preventDefault(); fetchInternships(); };

  return (
    <div>
      <h2 className="font-bold mb-3" style={{ fontSize: '1.4rem' }}>Browse Internships</h2>
      <form onSubmit={handleSearch} className="flex gap-2 mb-3" style={{ flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text2)' }} />
          <input className="input" style={{ paddingLeft: '2.2rem' }} placeholder="Search internships..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <input className="input" style={{ width: 180 }} placeholder="Filter by skill..."
          value={skill} onChange={e => setSkill(e.target.value)} />
        <button type="submit" className="btn btn-primary"><Filter size={16} />Filter</button>
      </form>
      {loading ? <div className="spinner" /> : (
        <div className="grid-3">
          {internships.length === 0 ? (
            <p className="text-muted">No internships found</p>
          ) : internships.map(i => <InternshipCard key={i._id} internship={i} />)}
        </div>
      )}
    </div>
  );
}
