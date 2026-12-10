import { requireAuth } from "@/lib/requireAuth";

export async function GET() {
  try {
    const access = await requireAuth();

    if (access.error) {
      return access.error;
    }

    return Response.json(
      {
        success: true,
        message: "Authentication successful",
        user: access.user,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Test authentication error:", error);

    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}