import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import Chat from './pages/Chat';

import StudentLayout from './pages/student/StudentLayout';
import StudentDashboard from './pages/student/StudentDashboard';
import Internships from './pages/student/Internships';
import InternshipDetail from './pages/student/InternshipDetail';
import MyApplications from './pages/student/MyApplications';
import Assessments from './pages/student/Assessments';
import StudentProfile from './pages/student/StudentProfile';
import Leaderboard from './pages/student/Leaderboard';

import MentorLayout from './pages/mentor/MentorLayout';
import MentorDashboard from './pages/mentor/MentorDashboard';
import MentorInternships from './pages/mentor/MentorInternships';
import MentorApplications from './pages/mentor/MentorApplications';
import MentorAssessments from './pages/mentor/MentorAssessments';
import MentorProfile from './pages/mentor/MentorProfile';

import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminInternships from './pages/admin/AdminInternships';
import AdminVerify from './pages/admin/AdminVerify';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" toastOptions={{ style: { background: '#1e293b', color: '#f1f5f9', border: '1px solid #334155' } }} />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/internships/:id" element={<InternshipDetail />} />

          <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />

          {/* Student Routes */}
          <Route path="/student" element={<ProtectedRoute roles={['student']}><StudentLayout /></ProtectedRoute>}>
            <Route index element={<StudentDashboard />} />
            <Route path="internships" element={<Internships />} />
            <Route path="applications" element={<MyApplications />} />
            <Route path="assessments" element={<Assessments />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="profile" element={<StudentProfile />} />
          </Route>

          {/* Mentor Routes */}
          <Route path="/mentor" element={<ProtectedRoute roles={['mentor']}><MentorLayout /></ProtectedRoute>}>
            <Route index element={<MentorDashboard />} />
            <Route path="internships" element={<MentorInternships />} />
            <Route path="applications" element={<MentorApplications />} />
            <Route path="assessments" element={<MentorAssessments />} />
            <Route path="profile" element={<MentorProfile />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminLayout /></ProtectedRoute>}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="internships" element={<AdminInternships />} />
            <Route path="verify" element={<AdminVerify />} />
          </Route>

          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
