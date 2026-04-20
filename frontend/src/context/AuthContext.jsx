import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const socketRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authAPI.getMe()
        .then(res => { setUser(res.data); initSocket(res.data._id); })
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const initSocket = (userId) => {
    socketRef.current = io('http://localhost:5000');
    socketRef.current.emit('user:online', userId);
    socketRef.current.on('users:online', setOnlineUsers);
  };

  const login = async (data) => {
    const res = await authAPI.login(data);
    localStorage.setItem('token', res.data.token);
    setUser(res.data.user);
    initSocket(res.data.user._id);
    return res.data.user;
  };

  const register = async (data) => {
    const res = await authAPI.register(data);
    localStorage.setItem('token', res.data.token);
    setUser(res.data.user);
    initSocket(res.data.user._id);
    return res.data.user;
  };

  const logout = () => {
    localStorage.removeItem('token');
    socketRef.current?.disconnect();
    setUser(null);
  };

  const updateUser = (data) => setUser(prev => ({ ...prev, ...data }));

  const loginAsGuest = (role) => {
    const guests = {
      student: { _id: 'guest-student', name: 'Guest Student', email: 'guest@student.com', role: 'student', skills: ['JavaScript', 'React'], interests: ['Web Development'], points: 0, badges: [], isGuest: true },
      mentor: { _id: 'guest-mentor', name: 'Guest Mentor', email: 'guest@mentor.com', role: 'mentor', company: 'Demo Corp', designation: 'Senior Engineer', expertise: ['React', 'Node.js'], isGuest: true },
      admin: { _id: 'guest-admin', name: 'Guest Admin', email: 'guest@admin.com', role: 'admin', isGuest: true },
    };
    setUser(guests[role]);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser, loginAsGuest, onlineUsers, socket: socketRef.current }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
