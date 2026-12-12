import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
const titles = { '/admin': 'Overview', '/admin/events': 'Manage events', '/admin/users': 'Manage users', '/student': 'Student dashboard', '/student/events': 'Discover events', '/student/registrations': 'My registrations', '/student/passes': 'Digital passes', '/student/attendance': 'My attendance', '/student/teams': 'Team workspace', '/student/submission': 'Project submission', '/judge': 'Judge dashboard', '/judge/submissions': 'Submission review', '/leaderboard': 'Leaderboard' };
export default function DashboardLayout() { const { pathname } = useLocation(); const title = Object.keys(titles).sort((a, b) => b.length - a.length).find((path) => pathname === path || (path !== '/student/events' && pathname.startsWith(`${path}/`))) ?? 'CampusForge'; return <div className="dashboard-shell"><Sidebar /><div className="main-column"><Navbar title={titles[title] ?? title} /><main className="dashboard-main"><Outlet /></main><Footer /></div></div>; }
