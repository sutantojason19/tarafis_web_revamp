import { requireAuth } from "@/lib/requireAuth";
import {
  getEventById,
  updateEvent,
  deleteEvent,
} from "@/lib/event";

function validId(id) {
  try {
    const n = BigInt(id);
    return n > 0n && n <= 18446744073709551615n;
  } catch {
    return false;
  }
}

export async function GET(request, { params }) {
  const { id } = await params;

  if (!validId(id)) {
    return Response.json(
      { error: "Invalid ID" },
      { status: 400 }
    );
  }

  try {
    const event = await getEventById(id);

    if (!event) {
      return Response.json(
        { error: "Event not found" },
        { status: 404 }
      );
    }

    return Response.json(event);
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Failed to fetch event" },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  const access = await requireAuth();
  if (access.error) return access.error;

  const { id } = await params;

  if (!validId(id)) {
    return Response.json(
      { error: "Invalid ID" },
      { status: 400 }
    );
  }

  try {
    const data = await request.json();

    if (
      (data.name !== undefined &&
        (typeof data.name !== "string" || !data.name.trim())) ||
      (data.slug !== undefined &&
        (typeof data.slug !== "string" || !data.slug.trim())) ||
      (data.highlights !== undefined &&
        (!Array.isArray(data.highlights) ||
          data.highlights.some(
            (h) => typeof h !== "string" || !h.trim()
          )))
    ) {
      return Response.json(
        { error: "Invalid event data" },
        { status: 400 }
      );
    }

    const updated = await updateEvent(id, data);

    if (!updated) {
      return Response.json(
        { error: "Event not found" },
        { status: 404 }
      );
    }

    return Response.json({
      message: "Event updated successfully",
      id,
    });
  } catch (error) {
    console.error(error);
    return Response.json(
      {
        error: error.code === "ER_DUP_ENTRY"
          ? "Slug already exists"
          : "Failed to update event"
      },
      {
        status: error.code === "ER_DUP_ENTRY" ? 409 : 500
      }
    );
  }
}

export async function DELETE(request, { params }) {
  const access = await requireAuth();
  if (access.error) return access.error;

  const { id } = await params;

  if (!validId(id)) {
    return Response.json(
      { error: "Invalid ID" },
      { status: 400 }
    );
  }

  try {
    const deleted = await deleteEvent(id);

    if (!deleted) {
      return Response.json(
        { error: "Event not found" },
        { status: 404 }
      );
    }

    return Response.json({
      message: "Event deleted successfully",
      id,
    });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Failed to delete event" },
      { status: 500 }
    );
  }
}