import { useState } from 'react';
import { ArrowLeft, CalendarDays, MapPin, Users, Ticket } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { eventService } from '../../services/eventService';
import { registrationService } from '../../services/registrationService';
import useApiData from '../../hooks/useApiData';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { notify } from '../../utils/notify';

export default function EventDetails() {
  const { id } = useParams(); const { data, loading, error, reload } = useApiData(() => eventService.get(id), id); const [busy, setBusy] = useState(false); const event = data?.event ?? data;
  async function register() { setBusy(true); try { await registrationService.register(id); notify('You’re registered for this event.'); reload(); } catch (err) { notify(err.message, 'error'); } finally { setBusy(false); } }
  if (loading) return <LoadingSpinner label="Loading event details" />; if (error) return <ErrorMessage message={error} onRetry={reload} />; if (!event) return <div className="empty-state panel"><h3>Event not found</h3><Link to="/student/events">Browse events</Link></div>;
  const registered = event.isRegistered || event.registrationStatus === 'REGISTERED';
  return <div className="page-stack"><Link className="back-link" to="/student/events"><ArrowLeft size={15} /> Back to events</Link><section className="event-detail-hero"><div className="event-detail-art"><span>✳</span></div><div className="event-detail-copy"><span className="eyebrow">{event.status ?? 'CAMPUS EVENT'}</span><h1>{event.title ?? event.name}<span>.</span></h1><p>{event.description ?? 'Details for this event will be shared by the organizer.'}</p><div className="event-detail-meta"><span><CalendarDays />{event.eventDate ?? event.date ?? 'Date to be announced'}</span><span><MapPin />{event.venue ?? 'Venue to be announced'}</span><span><Users />{event.registrationCount ?? 0} / {event.capacity ?? '—'} registrations</span></div><button className="button button-primary" onClick={register} disabled={busy || registered || event.status === 'FULL'}><Ticket size={16} />{busy ? 'Registering…' : registered ? 'You’re registered' : event.status === 'FULL' ? 'At capacity' : 'Register for this event'}</button></div></section><section className="panel detail-note"><h2>Before you arrive</h2><p>Registration availability and event rules are controlled by the backend. Your confirmation will appear here after a successful response.</p></section></div>;
}
