import { CalendarDays, MapPin, Users, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
export default function EventCard({ event, onRegister, busy = false }) {
  const id = event.id ?? event.eventId;
  const title = event.title ?? event.name ?? 'Untitled event';
  const capacity = event.capacity ?? event.maxParticipants;
  const count = event.registrationCount ?? event.registeredCount;
  const full = String(event.status ?? '').toUpperCase() === 'FULL' || (capacity && Number(count ?? 0) >= Number(capacity));
  const percent = capacity ? Math.min(100, Math.round((Number(count || 0) / Number(capacity)) * 100)) : null;
  return <article className="event-card"><div className="event-cover"><div className="event-cover-pattern" /><span className="event-badge">{event.status ?? 'UPCOMING'}</span><span className="event-cover-icon">✳</span></div><div className="event-card-content"><div className="event-date"><CalendarDays size={14} />{event.eventDate ?? event.date ?? 'Date to be announced'}</div><h3>{title}</h3><p className="event-description">{event.description || 'Bring your ideas, find collaborators, and build something worth sharing.'}</p><div className="event-meta"><span><MapPin size={14} />{event.venue ?? 'Venue to be announced'}</span><span><Users size={14} />{capacity ? `${count ?? 0} / ${capacity}` : 'Capacity TBD'}</span></div>{percent !== null && <div className="capacity-line"><i style={{ width: `${percent}%` }} /></div>}<div className="event-card-actions"><Link className="button button-soft" to={`/student/events/${id}`}>Details <ArrowUpRight size={15} /></Link>{onRegister && <button className="button button-primary" disabled={busy || event.isRegistered || full} onClick={() => onRegister(event)}>{busy ? 'Registering…' : event.isRegistered ? 'Registered' : full ? 'At capacity' : 'Register'}</button>}</div></div></article>;
}
