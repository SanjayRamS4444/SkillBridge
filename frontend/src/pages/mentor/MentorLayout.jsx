import { Outlet } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import { LayoutDashboard, Briefcase, Users, BookOpen, MessageSquare, User } from 'lucide-react';

const links = [
  { to: '/mentor', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/mentor/internships', icon: Briefcase, label: 'My Postings' },
  { to: '/mentor/applications', icon: Users, label: 'Applications' },
  { to: '/mentor/assessments', icon: BookOpen, label: 'Assessments' },
  { to: '/chat', icon: MessageSquare, label: 'Messages' },
  { to: '/mentor/profile', icon: User, label: 'Profile' },
];

export default function MentorLayout() {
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
