import { AlertCircle, RefreshCw } from 'lucide-react';
export default function ErrorMessage({ message, onRetry }) { return <div className="notice error-notice"><AlertCircle size={18} /><span>{message}</span>{onRetry && <button className="button button-soft" onClick={onRetry}><RefreshCw size={14} /> Retry</button>}</div>; }
