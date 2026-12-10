import { auth } from "@/auth";
import pool from "@/lib/db";

export async function requireAuth() {
  // Step 1: Check Auth.js session
  const session = await auth();

  if (!session?.user?.id) {
    return {
      error: Response.json(
        { error: "Unauthorized. Please log in." },
        { status: 401 }
      ),
    };
  }

  let conn;

  try {
    conn = await pool.getConnection();

    // Step 2: Check user still exists and is active
    const users = await conn.query(
      `
        SELECT id, name, email
        FROM users
        WHERE id = ?
          AND is_active = TRUE
        LIMIT 1
      `,
      [session.user.id]
    );

    if (users.length === 0) {
      return {
        error: Response.json(
          { error: "Account is inactive or no longer exists." },
          { status: 403 }
        ),
      };
    }

    // Step 3: Return authenticated user
    return {
      user: {
        id: String(users[0].id),
        name: users[0].name,
        email: users[0].email,
      },
    };

  } catch (error) {
    console.error("Authentication check failed:", error);

    return {
      error: Response.json(
        { error: "Unable to verify authorization." },
        { status: 503 }
      ),
    };
  } finally {
    if (conn) conn.release();
  }
}