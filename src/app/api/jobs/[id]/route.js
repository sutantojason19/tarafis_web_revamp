import { auth } from "@/auth";
import pool from "@/lib/db";
import {
  validateJob,
  insertPoints,
  getJob,
  validJobId,
} from "@/lib/job";

export async function GET(request, { params }) {
  const { id } = await params;

  if (!validJobId(id)) {
    return Response.json(
      { error: "Invalid job ID" },
      { status: 400 }
    );
  }

  try {
    const job = await getJob(pool, id);

    if (!job) {
      return Response.json(
        { error: "Job not found" },
        { status: 404 }
      );
    }

    return Response.json({ job });
  } catch (error) {
    console.error("Get job error:", error);

    return Response.json(
      { error: "Failed to fetch job" },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
    const session = await auth();

    console.log("Authenticated:", !!session);
    console.log("User ID:", session?.user?.id);
    console.log("User Role:", session?.user?.role);

    if (
      !session?.user ||
      !["admin", "editor"].includes(session.user.role)
    ) {
      return Response.json(
        { error: "Forbidden" },
        { status: 403 }
      );
  }

  const { id } = await params;

  if (!validJobId(id)) {
    return Response.json(
      { error: "Invalid job ID" },
      { status: 400 }
    );
  }

  let data;

  try {
    data = validateJob(await request.json());
  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 400 }
    );
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const result = await connection.execute(
      `UPDATE jobs SET
        title = ?,
        slug = ?,
        description = ?,
        location = ?,
        employment_type = ?,
        job_type = ?,
        education_level = ?,
        experience_level = ?,
        image_url = ?
       WHERE id = ?`,
      [
        data.title,
        data.slug,
        data.description,
        data.location,
        data.employment_type,
        data.job_type,
        data.education_level,
        data.experience_level,
        data.image_url,
        id,
      ]
    );

    if (result.affectedRows === 0) {
      await connection.rollback();

      return Response.json(
        { error: "Job not found" },
        { status: 404 }
      );
    }

    await connection.execute(
      "DELETE FROM job_points WHERE job_id = ?",
      [id]
    );

    await insertPoints(connection, id, data.points);

    const job = await getJob(connection, id);

    await connection.commit();

    return Response.json({
      message: "Job updated successfully",
      job,
    });
  } catch (error) {
    await connection.rollback();

    if (error.code === "ER_DUP_ENTRY") {
      return Response.json(
        { error: "Job slug already exists" },
        { status: 409 }
      );
    }

    console.error("Update job error:", error);

    return Response.json(
      { error: "Failed to update job" },
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}

export async function DELETE(request, { params }) {
  const session = await auth();

  if (
    !session?.user ||
    !["admin", "editor"].includes(session.user.role)
  ) {
    return Response.json(
      { error: "Forbidden" },
      { status: 403 }
    );
  }

  const { id } = await params;

  if (!validJobId(id)) {
    return Response.json(
      { error: "Invalid job ID" },
      { status: 400 }
    );
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    // Capture the image key for later cleanup.
    const rows = await connection.execute(
      "SELECT image_url FROM jobs WHERE id = ? FOR UPDATE",
      [id]
    );

    if (!rows.length) {
      await connection.rollback();

      return Response.json(
        { error: "Job not found" },
        { status: 404 }
      );
    }

    // Delete points explicitly, even if ON DELETE CASCADE
    // hasn't been configured.
    await connection.execute(
      "DELETE FROM job_points WHERE job_id = ?",
      [id]
    );

    await connection.execute(
      "DELETE FROM jobs WHERE id = ?",
      [id]
    );

    await connection.commit();

    return Response.json({
      message: "Job deleted successfully",
      deletedImageKey: rows[0].image_url,
    });
  } catch (error) {
    await connection.rollback();

    console.error("Delete job error:", error);

    return Response.json(
      { error: "Failed to delete job" },
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}
