import { useState } from 'react';
import { Award, Crown, Medal, Trophy } from 'lucide-react';
import { leaderboardService } from '../../services/leaderboardService';
import { eventService } from '../../services/eventService';
import useApiData from '../../hooks/useApiData';
import { asList } from '../../utils/response';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';
import LeaderboardTable from '../../components/LeaderboardTable';

export default function Leaderboard() {
  const [eventId, setEventId] = useState(''); const events = useApiData(() => eventService.list()); const { data, loading, error, reload } = useApiData(() => leaderboardService.list(eventId ? { eventId } : undefined), eventId); const rows = asList({ data }); const top = rows.slice(0, 3);
  return <div className="page-stack"><div className="page-heading"><div><span className="eyebrow">CELEBRATE THE BUILD</span><h1>Leaderboard<span>.</span></h1><p>Rankings and scores calculated by the judging backend.</p></div><span className="page-heading-icon"><Trophy /></span></div>{error && <ErrorMessage message={error} onRetry={reload} />}<div className="leaderboard-toolbar"><span className="eyebrow">FILTER BY EVENT</span><select value={eventId} onChange={(event) => setEventId(event.target.value)}><option value="">All events</option>{asList({ data: events.data }).map((event, index) => <option key={event.id ?? event.eventId ?? index} value={event.id ?? event.eventId}>{event.title ?? event.name}</option>)}</select></div>{loading ? <LoadingSpinner label="Loading official leaderboard" /> : rows.length ? <><section className="podium-grid">{top.map((row, index) => <article className={`podium-card podium-${index + 1}`} key={row.teamId ?? row.rank ?? index}><span className="podium-medal">{index === 0 ? <Crown /> : <Medal />}</span><span className="podium-rank">RANK {row.rank ?? index + 1}</span><h2>{row.teamName}</h2><p>{row.projectTitle}</p><strong>{row.averageScore}<small> / 100</small></strong><span className="podium-evals">{row.evaluationCount} evaluations</span></article>)}</section><section className="panel leaderboard-panel"><div className="panel-heading"><div><h2>All teams</h2><p>Official results provided by the backend</p></div><Award size={18} /></div><LeaderboardTable rows={rows.slice(3)} /></section></> : !error && <section className="panel"><LeaderboardTable rows={[]} /></section>}</div>;
}
