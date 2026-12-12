import { useState } from 'react';
import { CalendarCheck, CheckCircle2, Clock3, MapPin } from 'lucide-react';
import { attendanceService } from '../../services/attendanceService';
import useApiData from '../../hooks/useApiData';
import { asList } from '../../utils/response';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';

export default function MyAttendance() {
  const [filter, setFilter] = useState('All'); const { data, loading, error, reload } = useApiData(() => attendanceService.listMine()); const attendance = asList({ data }); const visible = attendance.filter((record) => filter === 'All' || String(record.status ?? '').toLowerCase() === filter.toLowerCase());
  return <div className="page-stack"><div className="page-heading"><div><span className="eyebrow">SHOWED UP, MADE IT COUNT</span><h1>My attendance<span>.</span></h1><p>Attendance records confirmed by event organizers.</p></div><span className="page-heading-icon"><CalendarCheck /></span></div>{error && <ErrorMessage message={error} onRetry={reload} />}<div className="attendance-filter"><span>RECORDS</span><select value={filter} onChange={(event) => setFilter(event.target.value)}><option>All</option><option>Present</option><option>Absent</option><option>Pending</option></select></div>{loading ? <LoadingSpinner label="Loading attendance" /> : visible.length ? <section className="panel attendance-list">{visible.map((record, index) => { const event = record.event ?? record; return <article className="attendance-row" key={record.id ?? index}><span className={`attendance-mark ${String(record.status).toLowerCase()}`}><CheckCircle2 size={18} /></span><span className="row-main"><strong>{event.title ?? record.eventTitle ?? event.eventName ?? 'Campus event'}</strong><small><CalendarCheck size={13} />{event.eventDate ?? record.attendedAt ?? 'Date pending'} <i>·</i> <MapPin size={13} />{event.venue ?? record.venue ?? 'Venue pending'}</small></span><span className={`status-pill ${String(record.status ?? 'PENDING').toLowerCase()}`}>{record.status ?? 'PENDING'}</span></article>; })}</section> : !error && <div className="empty-state panel"><span className="empty-icon"><Clock3 /></span><h3>Attendance shows up after check-in.</h3><p>Event organizers record attendance. Confirmed records will appear here.</p></div>}</div>;
}
