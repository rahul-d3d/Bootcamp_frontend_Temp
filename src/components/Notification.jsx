import { useEffect, useState } from 'react';
import { CheckCircle2, X, AlertCircle } from 'lucide-react';

export default function NotificationHost() {
  const [notice, setNotice] = useState(null);
  useEffect(() => {
    const handle = (event) => { setNotice(event.detail); window.setTimeout(() => setNotice(null), 4200); };
    window.addEventListener('cems:notice', handle);
    return () => window.removeEventListener('cems:notice', handle);
  }, []);
  if (!notice) return null;
  const Icon = notice.type === 'error' ? AlertCircle : CheckCircle2;
  return <div className={`toast ${notice.type}`} role="status"><Icon size={18} />{notice.message}<button onClick={() => setNotice(null)} aria-label="Dismiss"><X size={16} /></button></div>;
}
