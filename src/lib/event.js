import pool from "@/lib/db";

// ============================================
// GET EVENT BY SLUG
// ============================================

export async function getEventBySlug(slug) {
  const events = await pool.query(
    `SELECT
       id,
       name,
       slug,
       intro_summary,
       closing_summary,
       DATE_FORMAT(event_date, '%Y-%m-%d') AS event_date,
       event_category,
       image_url,
       created_at,
       updated_at
     FROM events
     WHERE slug = ?
     LIMIT 1`,
    [slug]
  );

  if (events.length === 0) return null;

  const event = events[0];

  // Retrieve highlights associated with the event
  const highlights = await pool.query(
    `SELECT
       id,
       highlight_text,
       sort_order
     FROM event_highlights
     WHERE event_id = ?
     ORDER BY sort_order ASC, id ASC`,
    [event.id]
  );

  return {
    ...event,
    id: String(event.id),
    highlights: highlights.map((highlight) => ({
      ...highlight,
      id: String(highlight.id),
    })),
  };
}

export async function getAllEvents() {
  const events = await pool.query(
    `SELECT
       id,
       name,
       slug,
       intro_summary,
       closing_summary,
       DATE_FORMAT(event_date, '%Y-%m-%d') AS event_date,
       event_category,
       image_url,
       created_at,
       updated_at
     FROM events
     ORDER BY event_date DESC, id DESC`
  );

  return events.map((event) => ({
    ...event,
    id: String(event.id),
  }));
}

export async function getEventById(id) {
  const events = await pool.query(
    "SELECT * FROM events WHERE id = ?",
    [id]
  );

  if (events.length === 0) return null;

  const highlights = await pool.query(
    `SELECT id, highlight_text, sort_order
     FROM event_highlights
     WHERE event_id = ?
     ORDER BY sort_order ASC, id ASC`,
    [id]
  );

  return {
    ...events[0],
    id: String(events[0].id),
    highlights: highlights.map((h) => ({
      ...h,
      id: String(h.id),
    })),
  };
}

export async function createEvent(data) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

   
    const result = await connection.query(
      `INSERT INTO events (
        name, slug, intro_summary, closing_summary,
        event_date, event_category, image_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        data.name,
        data.slug,
        data.intro_summary ?? null,
        data.closing_summary ?? null,
        data.event_date ?? null,
        data.event_category ?? null,
        data.image_url ?? null,
      ]
    );

    const eventId = result.insertId.toString();

    for (const [index, highlight] of
      (data.highlights ?? []).entries()) {
      await connection.query(
        `INSERT INTO event_highlights
         (event_id, highlight_text, sort_order)
         VALUES (?, ?, ?)`,
        [eventId, highlight, index]
      );
    }

    await connection.commit();
    return eventId;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function updateEvent(id, data) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const existing = await connection.query(
      "SELECT id FROM events WHERE id = ? FOR UPDATE",
      [id]
    );

    if (existing.length === 0) {
      await connection.rollback();
      return false;
    }

    const fields = [
      "name", "slug", "intro_summary",
      "closing_summary", "event_date",
      "event_category", "image_url"
    ];

    const updates = [];
    const values = [];

    for (const field of fields) {
      if (Object.prototype.hasOwnProperty.call(data, field)) {
        updates.push(`${field} = ?`);
        values.push(data[field]);
      }
    }

    if (updates.length > 0) {
      await connection.query(
        `UPDATE events SET ${updates.join(", ")}
         WHERE id = ?`,
        [...values, id]
      );
    }

    if (data.highlights !== undefined) {
      await connection.query(
        "DELETE FROM event_highlights WHERE event_id = ?",
        [id]
      );

      for (const [index, highlight] of
        data.highlights.entries()) {
        await connection.query(
          `INSERT INTO event_highlights
           (event_id, highlight_text, sort_order)
           VALUES (?, ?, ?)`,
          [id, highlight, index]
        );
      }
    }

    await connection.commit();
    return true;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function deleteEvent(id) {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const result = await connection.query(
      "DELETE FROM events WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      await connection.rollback();
      return false;
    }

    // Works whether or not the FK has ON DELETE CASCADE.
    await connection.query(
      "DELETE FROM event_highlights WHERE event_id = ?",
      [id]
    );

    await connection.commit();
    return true;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}