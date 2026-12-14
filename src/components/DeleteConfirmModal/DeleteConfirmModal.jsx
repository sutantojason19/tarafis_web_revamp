'use client';
import { useState } from 'react';
import Modal from '@/components/FormModal/Modal';
import { Trash2 } from 'lucide-react';

export default function DeleteConfirmModal({ name, onClose, onConfirm }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function confirm() {
    if (busy) return;
    setBusy(true); setError('');
    try { await onConfirm(); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return (
    <Modal isOpen={true} onClose={() => { if (!busy) onClose(); }}>
        <div
        className="
          mb-4 flex h-12 w-12 items-center
          justify-center rounded-full
          bg-red-100 text-red-600
        "
      >
        <Trash2 size={24} />
      </div>
      <h2 className="text-xl font-bold">Delete Product?</h2>
      <p className="mt-4 break-words">Are you sure you want to delete <strong>{name}</strong>?</p>
      <p className="mt-2 text-sm text-gray-500">This action cannot be undone.</p>
      {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button type="button" disabled={busy} onClick={onClose} className="rounded-lg border p-3">Cancel</button>
        <button type="button" disabled={busy} onClick={confirm} className="rounded-lg bg-red-600 p-3 text-white disabled:opacity-50">{busy ? 'Deleting...' : 'Delete Product'}</button>
      </div>
    </Modal>
  );
}
