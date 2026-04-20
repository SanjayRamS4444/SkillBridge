import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './Auth.css';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login, loginAsGuest } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form);
      toast.success(`Welcome back, ${user.name}!`);
      navigate(user.role === 'admin' ? '/admin' : user.role === 'mentor' ? '/mentor' : '/student');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = (role) => {
    loginAsGuest(role);
    toast.success(`Entered as Guest ${role.charAt(0).toUpperCase() + role.slice(1)}`);
    navigate(role === 'admin' ? '/admin' : role === 'mentor' ? '/mentor' : '/student');
  };

  return (
    <div className="auth-page">
      <div className="auth-card card">
        <div className="auth-header">
          <span className="auth-logo">⚡</span>
          <h1>SkillBridge</h1>
          <p className="text-muted text-sm">Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" placeholder="you@example.com"
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" placeholder="••••••••"
              value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
          </div>
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="guest-divider">
          <span>or try as guest</span>
        </div>

        <div className="guest-buttons">
          <button className="btn guest-btn guest-student" onClick={() => handleGuest('student')}>
            👨‍🎓 Guest Student
          </button>
          <button className="btn guest-btn guest-mentor" onClick={() => handleGuest('mentor')}>
            🧑‍💼 Guest Mentor
          </button>
          <button className="btn guest-btn guest-admin" onClick={() => handleGuest('admin')}>
            🛡️ Guest Admin
          </button>
        </div>

        <p className="text-sm text-muted" style={{ textAlign: 'center', marginTop: '1rem' }}>
          Don't have an account? <Link to="/register" className="text-primary">Register</Link>
        </p>
      </div>
    </div>
  );
}
