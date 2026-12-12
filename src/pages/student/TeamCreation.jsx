import { useState } from 'react';
import { ArrowLeft, Users, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { teamService } from '../../services/teamService';
import { eventService } from '../../services/eventService';
import useApiData from '../../hooks/useApiData';
import { asList } from '../../utils/response';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { notify } from '../../utils/notify';

export default function TeamCreation() {
  const { data, loading, error, reload } = useApiData(() => eventService.list()); const navigate = useNavigate(); const [teamName, setTeamName] = useState(''); const [eventId, setEventId] = useState(''); const [busy, setBusy] = useState(false); const events = asList({ data });
  async function submit(event) { event.preventDefault(); if (!teamName.trim() || !eventId) return; setBusy(true); try { await teamService.create({ teamName: teamName.trim(), eventId }); notify('Your team is ready.'); navigate('/student/teams'); } catch (err) { notify(err.message, 'error'); } finally { setBusy(false); } }
  return <div className="page-stack narrow-page"><Link className="back-link" to="/student/teams"><ArrowLeft size={15} /> Back to team workspace</Link><div className="page-heading"><div><span className="eyebrow">BUILD IT TOGETHER</span><h1>Start a team<span>.</span></h1><p>Give your crew a name and choose a challenge.</p></div></div><section className="panel form-panel"><div className="form-illustration"><Users size={22} /></div>{error && <ErrorMessage message={error} onRetry={reload} />}{loading ? <LoadingSpinner label="Loading events" /> : <form className="form-stack" onSubmit={submit}><label>Team name<input value={teamName} onChange={(event) => setTeamName(event.target.value)} placeholder="e.g. The Night Owls" maxLength="60" required /></label><label>Event<select value={eventId} onChange={(event) => setEventId(event.target.value)} required><option value="">Choose an event</option>{events.map((item, index) => <option key={item.id ?? item.eventId ?? index} value={item.id ?? item.eventId}>{item.title ?? item.name}</option>)}</select></label><div className="form-help">Only events returned by the backend can be selected.</div><div className="form-actions"><Link className="button button-soft" to="/student/teams">Cancel</Link><button className="button button-primary" disabled={busy || !events.length}><Plus size={16} />{busy ? 'Creating…' : 'Create team'}</button></div></form>}</section></div>;
}
