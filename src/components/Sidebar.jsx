import { NavLink } from 'react-router-dom';
import { Activity, Award, CalendarCheck, CalendarDays, ClipboardList, Compass, LayoutDashboard, LogOut, Settings, Shield, TicketCheck, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = {
  ADMIN: [['Overview', '/admin', LayoutDashboard], ['Manage events', '/admin/events', CalendarDays], ['Manage users', '/admin/users', Users]],
  STUDENT: [['Overview', '/student', LayoutDashboard], ['Discover events', '/student/events', Compass], ['My registrations', '/student/registrations', ClipboardList], ['Digital passes', '/student/passes', TicketCheck], ['My attendance', '/student/attendance', CalendarCheck], ['My team', '/student/teams', Users], ['Project submission', '/student/submission', Activity]],
  JUDGE: [['Overview', '/judge', LayoutDashboard], ['Submissions', '/judge/submissions', ClipboardList], ['Leaderboard', '/leaderboard', Award]],
};
export default function Sidebar() {
  const { role, user, logout } = useAuth(); const currentRole = String(role ?? 'STUDENT').toUpperCase();
  return <aside className="sidebar"><NavLink className="brand" to="/"><span className="brand-symbol">✳</span><span>campus<span>forge</span></span></NavLink><div className="workspace-label">WORKSPACE <span>TEAM 04</span></div><nav className="side-nav">{(links[currentRole] ?? links.STUDENT).map(([label, path, Icon]) => <NavLink key={path} end={path.endsWith('/admin') || path.endsWith('/student') || path.endsWith('/judge')} to={path} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={17} /><span>{label}</span></NavLink>)}</nav><div className="sidebar-bottom"><div className="help-card"><span className="help-mark">✳</span><strong>Big ideas start here.</strong><p>Build something that matters with your campus community.</p><span className="help-team">TEAM 04 · HACK THE FUTURE</span></div><div className="sidebar-profile"><span className="profile-avatar">{(user?.fullName ?? user?.name ?? 'U').slice(0, 1).toUpperCase()}</span><span className="profile-text"><strong>{user?.fullName ?? user?.name ?? 'Campus user'}</strong><small>{currentRole}</small></span><button className="logout-button" onClick={logout} title="Sign out"><LogOut size={16} /></button></div><NavLink className="settings-link" to="/unauthorized"><Settings size={15} /> Settings <Shield size={14} /></NavLink><span className="side-version">CampusForge · Spring 2026</span></div></aside>;
}
