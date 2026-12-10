import { getEventBySlug } from "@/lib/event";

// ============================================
// GET /api/events/slug/[slug]
// ============================================

export async function GET(request, { params }) {
  const { slug } = await params;

  // Validate slug
  if (
    typeof slug !== "string" ||
    !slug.trim() ||
    slug.length > 255
  ) {
    return Response.json(
      { error: "Invalid event slug" },
      { status: 400 }
    );
  }

  try {
    const event = await getEventBySlug(slug);

    if (!event) {
      return Response.json(
        { error: "Event not found" },
        { status: 404 }
      );
    }

    return Response.json(event);

  } catch (error) {
    console.error("Get event by slug error:", error);

    return Response.json(
      { error: "Failed to fetch event" },
      { status: 500 }
    );
  }
}