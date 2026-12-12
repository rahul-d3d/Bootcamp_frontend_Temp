import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import RoleBasedRoute from './components/RoleBasedRoute';
import NotificationHost from './components/Notification';
import DashboardLayout from './layouts/DashboardLayout';
import AuthLayout from './layouts/AuthLayout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageEvents from './pages/admin/ManageEvents';
import EventForm from './pages/admin/EventForm';
import ManageUsers from './pages/admin/ManageUsers';
import StudentDashboard from './pages/student/StudentDashboard';
import EventListing from './pages/student/EventListing';
import EventDetails from './pages/student/EventDetails';
import MyRegistrations from './pages/student/MyRegistrations';
import MyPasses from './pages/student/MyPasses';
import MyAttendance from './pages/student/MyAttendance';
import TeamCreation from './pages/student/TeamCreation';
import TeamManagement from './pages/student/TeamManagement';
import ProjectSubmission from './pages/student/ProjectSubmission';
import JudgeDashboard from './pages/judge/JudgeDashboard';
import SubmissionList from './pages/judge/SubmissionList';
import JudgeEvaluation from './pages/judge/JudgeEvaluation';
import Leaderboard from './pages/leaderboard/Leaderboard';
import NotFound from './pages/NotFound';
import Unauthorized from './pages/Unauthorized';

function LandingRedirect() {
  const { role, isAuthenticated, loading } = useAuth();
  if (loading) return <div className="loading-state"><span className="spinner" />Restoring session…</div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  const routes = { ADMIN: '/admin', STUDENT: '/student', JUDGE: '/judge' };
  return <Navigate to={routes[String(role ?? '').toUpperCase()] ?? '/unauthorized'} replace />;
}

function AppRoutes() {
  return <><Routes>
    <Route element={<AuthLayout />}><Route path="/login" element={<Login />} /><Route path="/register" element={<Register />} /></Route>
    <Route path="/unauthorized" element={<Unauthorized />} />
    <Route element={<ProtectedRoute />}>
      <Route element={<DashboardLayout />}>
        <Route element={<RoleBasedRoute allowed={['ADMIN']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/events" element={<ManageEvents />} />
          <Route path="/admin/events/new" element={<EventForm />} />
          <Route path="/admin/events/:id/edit" element={<EventForm />} />
          <Route path="/admin/users" element={<ManageUsers />} />
        </Route>
        <Route element={<RoleBasedRoute allowed={['STUDENT']} />}>
          <Route path="/student" element={<StudentDashboard />} />
          <Route path="/student/events" element={<EventListing />} />
          <Route path="/student/events/:id" element={<EventDetails />} />
          <Route path="/student/registrations" element={<MyRegistrations />} />
          <Route path="/student/passes" element={<MyPasses />} />
          <Route path="/student/attendance" element={<MyAttendance />} />
          <Route path="/student/teams" element={<TeamManagement />} />
          <Route path="/student/teams/new" element={<TeamCreation />} />
          <Route path="/student/submission" element={<ProjectSubmission />} />
        </Route>
        <Route element={<RoleBasedRoute allowed={['JUDGE']} />}>
          <Route path="/judge" element={<JudgeDashboard />} />
          <Route path="/judge/submissions" element={<SubmissionList />} />
          <Route path="/judge/submissions/:id" element={<JudgeEvaluation />} />
        </Route>
        <Route element={<RoleBasedRoute allowed={['JUDGE', 'ADMIN', 'STUDENT']} />}><Route path="/leaderboard" element={<Leaderboard />} /></Route>
      </Route>
    </Route>
    <Route path="/" element={<LandingRedirect />} />
    <Route path="*" element={<NotFound />} />
  </Routes><NotificationHost /></>;
}

export default function App() { return <BrowserRouter><AuthProvider><AppRoutes /></AuthProvider></BrowserRouter>; }
