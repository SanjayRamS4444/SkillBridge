import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, MessageSquare } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  const dashPath = user?.role === 'admin' ? '/admin' : user?.role === 'mentor' ? '/mentor' : '/student';

  return (
    <>
      {user?.isGuest && (
        <div style={{ background: 'rgba(245,158,11,0.15)', borderBottom: '1px solid rgba(245,158,11,0.3)', padding: '0.4rem 1.5rem', fontSize: '0.78rem', color: '#fbbf24', textAlign: 'center' }}>
          👀 You are in <strong>Guest Mode</strong> — data is for demo only.
          <Link to="/register" style={{ color: '#fbbf24', fontWeight: 700, marginLeft: 8 }}>Create a real account →</Link>
        </div>
      )}
      <nav className="navbar">
        <Link to={dashPath} className="navbar-brand">
          <span className="brand-icon">⚡</span>
          <span>SkillBridge</span>
        </Link>
        {user && (
          <div className="navbar-right">
            <Link to="/chat" className="nav-icon-btn"><MessageSquare size={18} /></Link>
            <div className="nav-user">
              <div className="avatar" style={{ width: 32, height: 32, fontSize: '0.8rem' }}>
                {user.name[0].toUpperCase()}
              </div>
              <div className="nav-user-info">
                <span className="nav-user-name">{user.name}</span>
                <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>{user.role}</span>
              </div>
            </div>
            <button className="nav-icon-btn" onClick={handleLogout}><LogOut size={18} /></button>
          </div>
        )}
      </nav>
    </>
  );
}
