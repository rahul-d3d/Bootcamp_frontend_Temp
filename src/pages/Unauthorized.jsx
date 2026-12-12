import { ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
export default function Unauthorized() { return <div className="standalone-state"><ShieldAlert size={36} /><span className="eyebrow">ACCESS RESTRICTED</span><h1>This space isn’t yours to enter.</h1><p>Your account doesn’t have permission to open this page.</p><Link className="button button-primary" to="/">Return to workspace</Link></div>; }
