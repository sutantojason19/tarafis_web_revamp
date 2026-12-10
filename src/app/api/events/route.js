import { requireAuth } from "@/lib/requireAuth";
import {
  getAllEvents,
  createEvent,
} from "@/lib/event";

export async function GET() {
  try {
    const events = await getAllEvents();
    return Response.json(events);
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Failed to fetch events" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const access = await requireAuth();
  if (access.error) return access.error;

  try {
    const data = await request.json();

    if (
      typeof data.name !== "string" ||
      !data.name.trim() ||
      typeof data.slug !== "string" ||
      !data.slug.trim() ||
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

    const id = await createEvent(data);

    return Response.json(
      { message: "Event created", id },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: error.code === "ER_DUP_ENTRY"
          ? "Slug already exists"
          : "Failed to create event"
      },
      {
        status: error.code === "ER_DUP_ENTRY" ? 409 : 500
      }
    );
  }
}