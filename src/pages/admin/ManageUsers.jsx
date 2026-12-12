import { useState } from 'react';
import { Search, Users, ShieldCheck } from 'lucide-react';
import { adminService } from '../../services/adminService';
import useApiData from '../../hooks/useApiData';
import { asList } from '../../utils/response';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';

export default function ManageUsers() {
  const { data, loading, error, reload } = useApiData(() => adminService.users()); const [query, setQuery] = useState(''); const users = asList({ data }).filter((user) => `${user.fullName ?? user.name ?? ''} ${user.email ?? ''} ${user.role ?? ''}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="page-stack"><div className="page-heading"><div><span className="eyebrow">PEOPLE & PERMISSIONS</span><h1>Manage users<span>.</span></h1><p>Review accounts and access roles returned by the API.</p></div><span className="page-heading-icon"><ShieldCheck /></span></div>{error && <ErrorMessage message={error} onRetry={reload} />}<section className="panel"><div className="table-toolbar"><label className="search-field"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search people" /></label><span className="result-count">{users.length} users</span></div>{loading ? <LoadingSpinner label="Loading users" /> : users.length ? <div className="table-wrap"><table><thead><tr><th>User</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead><tbody>{users.map((user, index) => <tr key={user.id ?? user.userId ?? index}><td><span className="mini-avatar">{(user.fullName ?? user.name ?? 'U').slice(0, 1)}</span><strong>{user.fullName ?? user.name ?? 'Campus user'}</strong></td><td>{user.email ?? '—'}</td><td><span className="status-pill upcoming">{user.role ?? '—'}</span></td><td>{user.createdAt ?? '—'}</td></tr>)}</tbody></table></div> : !error && <div className="empty-state"><span className="empty-icon"><Users /></span><h3>No users returned</h3><p>Connect the admin users endpoint to review campus accounts.</p></div>}</section><p className="form-help">Role editing is not enabled until the backend confirms authorized role-management operations.</p></div>;
}
