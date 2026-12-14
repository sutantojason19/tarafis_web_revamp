'use client';

import { useState } from 'react';
import Modal from '@/components/FormModal/Modal';
import BulletInput from '@/components/BulletInput/BulletInput';
import { uploadEventImage } from '@/lib/uploadEventImage';

const field = `
  block w-full min-w-0 rounded-lg
  border p-3 text-base
`;

export default function EditEventModal({
  event,
  onClose,
  onSaved,
}) {
  // Existing event information
  const [name, setName] = useState(event.name ?? '');

  const [introSummary, setIntroSummary] = useState(
    event.intro_summary ?? ''
  );

  const [closingSummary, setClosingSummary] = useState(
    event.closing_summary ?? ''
  );

  const [category, setCategory] = useState(
    event.event_category ?? ''
  );

  const [eventDate, setEventDate] = useState(
    event.event_date
      ? String(event.event_date).slice(0, 10)
      : ''
  );

  // Support both string and object highlight formats
  const [highlights, setHighlights] = useState(
    (event.highlights ?? []).map((highlight) =>
      typeof highlight === 'string'
        ? highlight
        : highlight.highlight_text ?? ''
    )
  );

  // Image and form states
  const [imageFile, setImageFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();

    if (busy) return;

    setBusy(true);
    setError('');

    try {
      // Validate required fields
      if (!name.trim()) {
        throw new Error('Event name is required');
      }

      if (!eventDate) {
        throw new Error('Event date is required');
      }

      // Format highlights
      const formattedHighlights = highlights
        .filter(
          (highlight) =>
            typeof highlight === 'string' &&
            highlight.trim()
        )
        .map((highlight) => highlight.trim());

      // Upload new image or retain existing image
      const imageUrl = imageFile
        ? await uploadEventImage(imageFile)
        : event.image_url ?? null;

      // Update event information
      const response = await fetch(
        `/api/events/${event.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            slug: event.slug,
            intro_summary: introSummary.trim() || null,
            closing_summary: closingSummary.trim() || null,
            event_category: category.trim() || null,
            event_date: eventDate,
            image_url: imageUrl,
            highlights: formattedHighlights,
          }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error ||
          data.message ||
          `Update failed (${response.status})`
        );
      }

      await onSaved();

    } catch (err) {
      setError(err.message || 'Failed to update event');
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
      <h2 className="text-xl font-bold">
        Edit Event
      </h2>

      <form
        onSubmit={submit}
        className="
          mt-4 max-h-[65dvh] space-y-4
          overflow-y-auto p-1
        "
      >
        <fieldset
          disabled={busy}
          className="min-w-0 space-y-4"
        >
          {/* Event Name */}
          <label className="block">
            Event Name

            <input
              className={field}
              required
              maxLength={255}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          {/* Event Image */}
          <label className="block">
            Replace Image

            <input
              className={field}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) =>
                setImageFile(e.target.files?.[0] ?? null)
              }
            />
          </label>

          <p className="text-xs text-gray-500">
            Leave empty to keep the current image.
          </p>

          {/* Event Category */}
          <label className="block">
            Event Category

            <input
              className={field}
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            />
          </label>

          {/* Event Date */}
          <label className="block">
            Event Date

            <input
              className={field}
              type="date"
              required
              value={eventDate}
              onChange={(e) =>
                setEventDate(e.target.value)
              }
            />
          </label>

          {/* Introduction Summary */}
          <label className="block">
            Introduction Summary

            <textarea
              className={field}
              rows={4}
              value={introSummary}
              onChange={(e) =>
                setIntroSummary(e.target.value)
              }
            />
          </label>

          {/* Event Highlights */}
          <BulletInput
            label="Event Highlights"
            value={highlights}
            onChange={setHighlights}
          />

          {/* Closing Summary */}
          <label className="block">
            Closing Summary

            <textarea
              className={field}
              rows={4}
              value={closingSummary}
              onChange={(e) =>
                setClosingSummary(e.target.value)
              }
            />
          </label>
        </fieldset>

        {/* Error Message */}
        {error && (
          <p
            role="alert"
            className="break-words text-sm text-red-600"
          >
            {error}
          </p>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            className="
              min-h-12 rounded-full border
              px-5 py-3 font-medium
              cursor-pointer hover:bg-gray-50
              disabled:opacity-50
            "
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={busy}
            className="
              min-h-12 rounded-full
              bg-[#2867AD] px-5 py-3
              font-medium text-white
              cursor-pointer hover:bg-[#20558F]
              disabled:opacity-50
            "
          >
            {busy ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </Modal>
  );
}