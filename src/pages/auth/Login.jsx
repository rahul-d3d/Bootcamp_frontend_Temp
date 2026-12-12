import { useState } from 'react';
import { Eye, EyeOff, LockKeyhole, Mail, ArrowRight } from 'lucide-react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { notify } from '../../utils/notify';

const landingFor = (role) => ({ ADMIN: '/admin', STUDENT: '/student', JUDGE: '/judge' }[String(role || '').toUpperCase()] || '/student');
export default function Login() {
  const { login, isAuthenticated, role } = useAuth(); const navigate = useNavigate(); const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' }); const [show, setShow] = useState(false); const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  if (isAuthenticated) return <Navigate to={landingFor(role)} replace />;
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  async function submit(event) { event.preventDefault(); setError(''); if (!form.email || !form.password) return setError('Enter your email and password.'); setBusy(true); try { const user = await login(form); notify('Welcome back. You’re signed in.'); navigate(location.state?.from?.pathname || landingFor(user.role), { replace: true }); } catch (err) { setError(err.message); } finally { setBusy(false); } }
  return <div className="auth-card"><span className="auth-kicker muted">WELCOME BACK</span><h2>Sign in to your<br /><em>next big idea.</em></h2><p className="auth-subtitle">Pick up where your team left off.</p>{error && <div className="field-error">{error}</div>}<form onSubmit={submit} className="form-stack"><label>Email address<span className="input-icon"><Mail size={16} /><input type="email" name="email" value={form.email} onChange={update} autoComplete="email" placeholder="you@university.edu" required /></span></label><label>Password<span className="input-icon"><LockKeyhole size={16} /><input type={show ? 'text' : 'password'} name="password" value={form.password} onChange={update} autoComplete="current-password" placeholder="Your password" required /><button type="button" className="show-password" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={16} /> : <Eye size={16} />}</button></span></label><div className="auth-options"><label className="remember"><input type="checkbox" /> Keep me signed in</label><a href="mailto:campusforge-support@example.edu">Forgot password?</a></div><button className="button button-primary auth-submit" disabled={busy}>{busy ? 'Signing in…' : <>Sign in <ArrowRight size={16} /></>}</button></form><div className="auth-switch">New to CampusForge? <Link to="/register">Create an account</Link></div><div className="auth-contract-note">API routes and login response mapping are provisional until the backend contract is confirmed.</div></div>;
}
