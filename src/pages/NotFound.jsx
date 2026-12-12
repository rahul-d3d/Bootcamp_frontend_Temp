import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
export default function NotFound() { return <div className="standalone-state"><Compass size={36} /><span className="eyebrow">404 · WRONG TURN</span><h1>This page isn’t on the map.</h1><p>Head back to your workspace and keep building.</p><Link className="button button-primary" to="/">Back to CampusForge <ArrowLeft size={16} /></Link></div>; }
