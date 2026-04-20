import { useEffect, useState } from 'react';
import { adminAPI } from '../../services/api';
import { Trophy } from 'lucide-react';

export default function Leaderboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getUsers('student').then(res => {
      const sorted = res.data.sort((a, b) => (b.points || 0) - (a.points || 0));
      setStudents(sorted);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner" />;

  const medals = ['🥇', '🥈', '🥉'];

  return (
    <div style={{ maxWidth: 700 }}>
      <h2 className="font-bold mb-3" style={{ fontSize: '1.4rem' }}>🏆 Leaderboard</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {students.map((s, i) => (
          <div key={s._id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1rem' }}>
            <span style={{ fontSize: '1.3rem', width: 30 }}>{medals[i] || `#${i + 1}`}</span>
            <div className="avatar">{s.name[0]}</div>
            <div style={{ flex: 1 }}>
              <p className="font-semibold text-sm">{s.name}</p>
              <p className="text-xs text-muted">{s.education || 'Student'}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p className="font-bold text-primary">{s.points || 0} pts</p>
              <p className="text-xs text-muted">{s.badges?.length || 0} badges</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
