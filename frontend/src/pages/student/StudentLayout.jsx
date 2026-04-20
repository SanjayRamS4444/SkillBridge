import { Outlet } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import { LayoutDashboard, Briefcase, ClipboardList, BookOpen, MessageSquare, User, Trophy } from 'lucide-react';

const links = [
  { to: '/student', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/student/internships', icon: Briefcase, label: 'Internships' },
  { to: '/student/applications', icon: ClipboardList, label: 'My Applications' },
  { to: '/student/assessments', icon: BookOpen, label: 'Assessments' },
  { to: '/student/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { to: '/chat', icon: MessageSquare, label: 'Messages' },
  { to: '/student/profile', icon: User, label: 'Profile' },
];

export default function StudentLayout() {
  return (
    <div>
      <Navbar />
      <div style={{ display: 'flex' }}>
        <Sidebar links={links} />
        <main style={{ flex: 1, padding: '1.5rem', minHeight: 'calc(100vh - 60px)' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
