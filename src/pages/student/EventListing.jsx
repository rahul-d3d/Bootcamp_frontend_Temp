import { useMemo, useState } from 'react';
import { CalendarDays, Search, SlidersHorizontal } from 'lucide-react';
import { eventService } from '../../services/eventService';
import { registrationService } from '../../services/registrationService';
import useApiData from '../../hooks/useApiData';
import { asList } from '../../utils/response';
import EventCard from '../../components/EventCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import { notify } from '../../utils/notify';

export default function EventListing() {
  const { data, loading, error, reload } = useApiData(() => eventService.list()); const [registrations, setRegistrations] = useState(new Set()); const [busyId, setBusyId] = useState(null); const [query, setQuery] = useState(''); const [status, setStatus] = useState('All'); const [sort, setSort] = useState('Soonest');
  const events = asList({ data }); const visible = useMemo(() => events.filter((event) => `${event.title ?? event.name} ${event.description ?? ''} ${event.venue ?? ''}`.toLowerCase().includes(query.toLowerCase()) && (status === 'All' || String(event.status ?? '').toLowerCase() === status.toLowerCase())).sort((a, b) => sort === 'A–Z' ? String(a.title ?? a.name).localeCompare(String(b.title ?? b.name)) : String(a.eventDate ?? a.date ?? '').localeCompare(String(b.eventDate ?? b.date ?? ''))), [events, query, status, sort]);
  async function register(event) { const id = event.id ?? event.eventId; setBusyId(id); try { await registrationService.register(id); setRegistrations((current) => new Set(current).add(id)); notify('You’re registered. See you there!'); reload(); } catch (err) { notify(err.message, 'error'); } finally { setBusyId(null); } }
  const shownEvents = visible.map((event) => ({ ...event, isRegistered: event.isRegistered || registrations.has(event.id ?? event.eventId) }));
  return <div className="page-stack"><div className="page-heading"><div><span className="eyebrow">FIND YOUR NEXT THING</span><h1>Events worth showing up for<span>.</span></h1><p>Hackathons, workshops, and the people you haven’t met yet.</p></div><span className="page-heading-icon"><CalendarDays /></span></div>{error && <ErrorMessage message={error} onRetry={reload} />}<div className="event-filters"><label className="search-field"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search events, places, ideas" /></label><label className="filter-control"><SlidersHorizontal size={15} /><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="All">All statuses</option><option value="UPCOMING">Upcoming</option><option value="ACTIVE">Active</option><option value="COMPLETED">Completed</option></select></label><select className="sort-select" value={sort} onChange={(event) => setSort(event.target.value)}><option>Soonest</option><option>A–Z</option></select></div>{loading ? <LoadingSpinner label="Finding campus events" /> : shownEvents.length ? <div className="event-grid">{shownEvents.map((event, index) => <EventCard key={event.id ?? event.eventId ?? index} event={event} busy={busyId === (event.id ?? event.eventId)} onRegister={register} />)}</div> : !error && <div className="empty-state panel"><span className="empty-icon"><CalendarDays /></span><h3>{query ? 'No matches this time' : 'The calendar is waiting'}</h3><p>{query ? 'Try a different search or status filter.' : 'When organizers publish events, they’ll show up here.'}</p></div>}</div>;
}
