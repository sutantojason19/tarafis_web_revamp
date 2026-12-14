'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import Modal from '@/components/FormModal/Modal';

export default function DeleteEventModal({
  event,
  onClose,
  onDeleted,
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleDelete() {
    if (busy) return;

    setBusy(true);
    setError('');

    try {
      const response = await fetch(
        `/api/events/${event.id}`,
        {
          method: 'DELETE',
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error ||
          data.message ||
          `Delete failed (${response.status})`
        );
      }

      await onDeleted();

    } catch (err) {
      setError(err.message || 'Failed to delete event');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal
      isOpen={true}
      onClose={() => {
        if (!busy) onClose();
      }}
    >
      <div
        className="
          mb-4 flex h-12 w-12 items-center
          justify-center rounded-full
          bg-red-100 text-red-600
        "
      >
        <Trash2 size={24} />
      </div>

      <h2 className="text-xl font-bold">
        Delete Event
      </h2>

      <p className="mt-3 text-gray-700">
        Are you sure you want to delete{' '}
        <strong>{event.name}</strong>?
      </p>

      <p className="mt-2 text-sm text-gray-500">
        This will permanently delete the event and
        its associated highlights. This action
        cannot be undone.
      </p>

      {error && (
        <p
          role="alert"
          className="mt-4 text-sm text-red-600"
        >
          {error}
        </p>
      )}

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          disabled={busy}
          onClick={onClose}
          className="
            min-h-12 rounded-lg border
            px-5 py-3 font-medium
            cursor-pointer hover:bg-gray-50
            disabled:opacity-50
          "
        >
          Cancel
        </button>

        <button
          type="button"
          disabled={busy}
          onClick={handleDelete}
          className="
            min-h-12 rounded-lg
            bg-red-600 px-5 py-3
            font-medium text-white
            cursor-pointer hover:bg-red-700
            disabled:opacity-50
          "
        >
          {busy ? 'Deleting...' : 'Delete Event'}
        </button>
      </div>
    </Modal>
  );
}