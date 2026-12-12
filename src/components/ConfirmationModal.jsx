import { AlertTriangle } from 'lucide-react';
export default function ConfirmationModal({ open, title = 'Are you sure?', message, onConfirm, onCancel, busy = false }) {
  if (!open) return null;
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onCancel?.()}><section className="confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title"><span className="modal-icon"><AlertTriangle size={20} /></span><h2 id="confirm-title">{title}</h2><p>{message}</p><div className="form-actions"><button className="button button-soft" onClick={onCancel} disabled={busy}>Cancel</button><button className="button button-danger" onClick={onConfirm} disabled={busy}>{busy ? 'Working…' : 'Confirm'}</button></div></section></div>;
}
