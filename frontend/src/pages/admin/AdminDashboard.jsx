import { useEffect, useState } from 'react';
import { adminAPI } from '../../services/api';
import { Users, Briefcase, ClipboardList, TrendingUp, UserCheck, Award } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    adminAPI.getStats().then(res => setStats(res.data));
  }, []);

  if (!stats) return <div className="spinner" />;

  const cards = [
    { label: 'Students', value: stats.students, icon: Users, color: '#6366f1' },
    { label: 'Mentors', value: stats.mentors, icon: UserCheck, color: '#10b981' },
    { label: 'Internships', value: stats.internships, icon: Briefcase, color: '#f59e0b' },
    { label: 'Applications', value: stats.applications, icon: ClipboardList, color: '#3b82f6' },
    { label: 'Accepted', value: stats.accepted, icon: Award, color: '#ec4899' },
    { label: 'Placement Rate', value: `${stats.placementRate}%`, icon: TrendingUp, color: '#14b8a6' },
  ];

  const pieData = [
    { name: 'Students', value: stats.students },
    { name: 'Mentors', value: stats.mentors },
  ];
  const COLORS = ['#6366f1', '#10b981'];

  return (
    <div>
      <h2 className="font-bold mb-3" style={{ fontSize: '1.4rem' }}>Admin Dashboard</h2>
      <div className="grid-3 mb-3">
        {cards.map(c => (
          <div key={c.label} className="card">
            <div style={{ background: c.color + '22', color: c.color, width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem' }}>
              <c.icon size={20} />
            </div>
            <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>{c.value}</div>
            <div className="text-muted text-sm">{c.label}</div>
          </div>
        ))}
      </div>
      <div className="grid-2">
        <div className="card">
          <h3 className="font-semibold mb-3">User Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={70} dataKey="value" label>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3">Platform Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[
              { label: 'Total Users', value: stats.students + stats.mentors },
              { label: 'Active Internships', value: stats.internships },
              { label: 'Total Applications', value: stats.applications },
              { label: 'Success Rate', value: `${stats.placementRate}%` },
            ].map(item => (
              <div key={item.label} className="flex justify-between items-center" style={{ padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
                <span className="text-sm text-muted">{item.label}</span>
                <span className="font-semibold">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
