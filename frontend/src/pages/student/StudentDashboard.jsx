import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { internshipAPI, applicationAPI, assessmentAPI } from '../../services/api';
import { Briefcase, ClipboardList, BookOpen, Trophy, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import InternshipCard from '../../components/common/InternshipCard';
import './StudentDashboard.css';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [recommended, setRecommended] = useState([]);
  const [applications, setApplications] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      internshipAPI.getRecommended(),
      applicationAPI.getMy(),
      assessmentAPI.getMyResults(),
    ]).then(([r, a, res]) => {
      setRecommended(r.data.slice(0, 3));
      setApplications(a.data);
      setResults(res.data);
    }).finally(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Applications', value: applications.length, icon: ClipboardList, color: '#6366f1' },
    { label: 'Shortlisted', value: applications.filter(a => a.status === 'shortlisted').length, icon: TrendingUp, color: '#10b981' },
    { label: 'Assessments', value: results.length, icon: BookOpen, color: '#f59e0b' },
    { label: 'Points', value: user?.points || 0, icon: Trophy, color: '#ec4899' },
  ];

  const chartData = results.map(r => ({
    name: r.assessment?.skillCategory || 'Test',
    score: r.percentage,
  }));

  if (loading) return <div className="spinner" />;

  return (
    <div className="student-dashboard">
      <div className="dashboard-welcome card mb-3">
        <div className="flex items-center gap-2">
          <div className="avatar" style={{ width: 52, height: 52, fontSize: '1.3rem' }}>
            {user?.name[0]}
          </div>
          <div>
            <h2>Welcome back, {user?.name}! 👋</h2>
            <p className="text-muted text-sm">{user?.education || 'Complete your profile to get better recommendations'}</p>
          </div>
        </div>
        {user?.badges?.length > 0 && (
          <div className="flex gap-1 mt-2" style={{ flexWrap: 'wrap' }}>
            {user.badges.map((b, i) => <span key={i} className="badge badge-warning">🏆 {b.name}</span>)}
          </div>
        )}
      </div>

      <div className="grid-4 mb-3">
        {stats.map(s => (
          <div key={s.label} className="stat-card card">
            <div className="stat-icon" style={{ background: s.color + '22', color: s.color }}>
              <s.icon size={20} />
            </div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label text-muted text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div>
          <h3 className="section-title mb-2">Recommended Internships</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {recommended.length === 0 ? (
              <div className="card text-muted text-sm">Update your skills to get recommendations</div>
            ) : recommended.map(i => <InternshipCard key={i._id} internship={i} matchScore={i.matchScore} />)}
          </div>
        </div>
        <div>
          <h3 className="section-title mb-2">Assessment Scores</h3>
          <div className="card">
            {chartData.length === 0 ? (
              <p className="text-muted text-sm">No assessments taken yet</p>
            ) : (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData}>
                  <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }} />
                  <Bar dataKey="score" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
          <h3 className="section-title mb-2 mt-3">Recent Applications</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {applications.slice(0, 4).map(a => (
              <div key={a._id} className="card" style={{ padding: '0.75rem 1rem' }}>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-semibold">{a.internship?.title}</p>
                    <p className="text-xs text-muted">{a.internship?.company}</p>
                  </div>
                  <span className={`badge badge-${a.status === 'accepted' ? 'success' : a.status === 'rejected' ? 'danger' : a.status === 'shortlisted' ? 'warning' : 'primary'}`}>
                    {a.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
