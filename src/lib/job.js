
const SECTIONS = [
  "what_you_will_do",
  "who_we_are_looking_for",
  "why_join_us",
];

// ============================================
// VALIDATE JOB DATA
// ============================================

export function validateJob(body) {
  if (
    !body ||
    typeof body !== "object" ||
    Array.isArray(body)
  ) {
    throw new Error("Invalid request body");
  }

  const required = ["title", "slug"];

  for (const field of required) {
    if (
      typeof body[field] !== "string" ||
      !body[field].trim() ||
      body[field].length > 255
    ) {
      throw new Error(`Invalid ${field}`);
    }
  }

  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(body.slug)
  ) {
    throw new Error(
      "Slug must be lowercase and hyphen-separated"
    );
  }

  const optionalFields = [
    "description",
    "location",
    "employment_type",
    "job_type",
    "education_level",
    "experience_level",
    "image_url",
  ];

  for (const field of optionalFields) {
    const value = body[field];

    if (
      value !== undefined &&
      value !== null &&
      typeof value !== "string"
    ) {
      throw new Error(`Invalid ${field}`);
    }

    const maxLength =
      field === "description"
        ? 65535
        : field === "image_url"
        ? 500
        : 255;

    if (
      typeof value === "string" &&
      value.length > maxLength
    ) {
      throw new Error(`${field} is too long`);
    }
  }

  // Validate S3 image key
  if (
    body.image_url &&
    !/^jobs\/[a-zA-Z0-9/_-]+\.(jpg|jpeg|png|webp)$/.test(
      body.image_url
    )
  ) {
    throw new Error("Invalid job image key");
  }

  // Validate job points
  if (
    !Array.isArray(body.points) ||
    body.points.length > 100
  ) {
    throw new Error(
      "points must be an array of at most 100 items"
    );
  }

  for (const point of body.points) {
    if (
      !point ||
      typeof point !== "object" ||
      Array.isArray(point) ||
      !SECTIONS.includes(point.section) ||
      typeof point.point_text !== "string" ||
      !point.point_text.trim() ||
      point.point_text.length > 65535 ||
      !Number.isSafeInteger(point.sort_order) ||
      point.sort_order < 0
    ) {
      throw new Error("Invalid job point");
    }
  }

  return {
    title: body.title.trim(),
    slug: body.slug.trim(),
    description: body.description ?? null,
    location: body.location ?? null,
    employment_type: body.employment_type ?? null,
    job_type: body.job_type ?? null,
    education_level: body.education_level ?? null,
    experience_level: body.experience_level ?? null,
    image_url: body.image_url ?? null,
    points: body.points,
  };
}

// ============================================
// INSERT JOB POINTS
// ============================================

export async function insertPoints(
  connection,
  jobId,
  points
) {
  for (const point of points) {
    await connection.query(
      `INSERT INTO job_points (
        job_id,
        section,
        point_text,
        sort_order
      ) VALUES (?, ?, ?, ?)`,
      [
        jobId,
        point.section,
        point.point_text.trim(),
        point.sort_order,
      ]
    );
  }
}

// ============================================
// GET JOB BY ID
// ============================================

export async function getJob(connection, id) {
  // MariaDB returns rows directly
  const jobs = await connection.query(
    `SELECT
       CAST(id AS CHAR) AS id,
       title,
       slug,
       description,
       location,
       employment_type,
       job_type,
       education_level,
       experience_level,
       image_url,
       created_at,
       updated_at
     FROM jobs
     WHERE id = ?`,
    [id]
  );

  if (jobs.length === 0) {
    return null;
  }

  // Get all points associated with the job
  const points = await connection.query(
    `SELECT
       CAST(id AS CHAR) AS id,
       section,
       point_text,
       sort_order
     FROM job_points
     WHERE job_id = ?
     ORDER BY FIELD(
       section,
       'what_you_will_do',
       'who_we_are_looking_for',
       'why_join_us'
     ),
     sort_order ASC,
     id ASC`,
    [id]
  );

  return {
    ...jobs[0],
    points,
  };
}

// ============================================
// VALIDATE JOB ID
// ============================================

export function validJobId(id) {
  if (
    typeof id !== "string" ||
    !/^[1-9]\d*$/.test(id)
  ) {
    return false;
  }

  try {
    const jobId = BigInt(id);

    return (
      jobId > 0n &&
      jobId <= 18446744073709551615n
    );
  } catch {
    return false;
  }
}
