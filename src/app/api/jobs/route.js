
import { auth } from "@/auth";
import pool from "@/lib/db";
import {
  validateJob,
  insertPoints,
  getJob,
} from "@/lib/job";

export async function POST(request) {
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

    const result = await connection.query(
      `INSERT INTO jobs (
        title, slug, description, location,
        employment_type, job_type,
        education_level, experience_level,
        image_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
      ]
    );

    await insertPoints(
      connection,
      result.insertId,
      data.points
    );

    const job = await getJob(
      connection,
      String(result.insertId)
    );

    await connection.commit();

    return Response.json(
      { message: "Job created successfully", job },
      { status: 201 }
    );
  } catch (error) {
    await connection.rollback();

    if (error.code === "ER_DUP_ENTRY") {
      return Response.json(
        { error: "Job slug already exists" },
        { status: 409 }
      );
    }

    console.error("Create job error:", error);

    return Response.json(
      { error: "Failed to create job" },
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}

export async function GET() {
  try {
    const jobs = await pool.query(
      `SELECT
         CAST(id AS CHAR) AS id,
         title, slug, description, location,
         employment_type, job_type,
         education_level, experience_level,
         image_url, created_at, updated_at
       FROM jobs
       ORDER BY created_at DESC, id DESC`
    );

    return Response.json({ jobs });
  } catch (error) {
    console.error("List jobs error:", error);

    return Response.json(
      { error: "Failed to fetch jobs" },
      { status: 500 }
    );
  }
}
