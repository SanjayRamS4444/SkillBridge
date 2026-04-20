import { Outlet } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Sidebar from '../../components/common/Sidebar';
import { LayoutDashboard, Users, Briefcase, Shield } from 'lucide-react';

const links = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/users', icon: Users, label: 'Users' },
  { to: '/admin/internships', icon: Briefcase, label: 'Internships' },
  { to: '/admin/verify', icon: Shield, label: 'Verification' },
];

export default function AdminLayout() {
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
