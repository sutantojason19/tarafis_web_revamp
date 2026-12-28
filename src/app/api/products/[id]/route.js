import pool from "@/lib/db";
import { requireAuth } from "@/lib/requireAuth";

// Converts the URL id into a valid number
function parseProductId(id) {
  const productId = Number(id);

  if (!Number.isInteger(productId) || productId <= 0) {
    return null;
  }

  return productId;
}


// ==========================================
// GET /api/products/:id
// ==========================================

export async function GET(request, { params }) {
  let conn;

  try {
    const { id } = await params;
    const productId = parseProductId(id);

    if (!productId) {
      return Response.json(
        { error: "Invalid product ID" },
        { status: 400 }
      );
    }

    conn = await pool.getConnection();

    // Get product
    const products = await conn.query(
      `
        SELECT
          id,
          name,
          slug,
          description,
          product_type,
          product_category,
          image_key,
          video_url,
          created_at,
          updated_at
        FROM products
        WHERE id = ?
      `,
      [productId]
    );

    if (products.length === 0) {
      return Response.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    // Get features
    const features = await conn.query(
      `
        SELECT
          id,
          feature_text,
          sort_order
        FROM product_features
        WHERE product_id = ?
        ORDER BY sort_order ASC
      `,
      [productId]
    );

    // Get specs
    const specs = await conn.query(
      `
        SELECT
          id,
          spec_key,
          spec_value,
          sort_order
        FROM product_specs
        WHERE product_id = ?
        ORDER BY sort_order ASC
      `,
      [productId]
    );

    
return Response.json({
  product: {
    ...products[0],

    // Convert MariaDB BigInt into a regular number
    id: Number(products[0].id),

    features: features.map((feature) => ({
      id: Number(feature.id),
      text: feature.feature_text,
      sortOrder: feature.sort_order,
    })),

    specs: specs.map((spec) => ({
      id: Number(spec.id),
      key: spec.spec_key,
      value: spec.spec_value,
      sortOrder: spec.sort_order,
    })),
  },
});


  } catch (error) {
    console.error("GET product error:", error);

    return Response.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );

  } finally {
    if (conn) conn.release();
  }
}


// ==========================================
// PUT /api/products/:id
// ==========================================

export async function PUT(request, { params }) {
  let conn;

  const access = await requireAuth();

  if (access.error) {
    return access.error;
  }

  try {
    const { id } = await params;
    const productId = parseProductId(id);

    if (!productId) {
      return Response.json(
        { error: "Invalid product ID" },
        { status: 400 }
      );
    }

    const body = await request.json();

    const {
      name,
      slug,
      description = null,
      productType = null,
      productCategory = null,
      imageKey = null,
      features = [],
      specs = [],
      video_url, // NEW
    } = body;

    // ==========================================
    // Basic validation
    // ==========================================

    if (
      typeof name !== "string" ||
      typeof slug !== "string" ||
      !name.trim() ||
      !slug.trim()
    ) {
      return Response.json(
        { error: "Name and slug are required" },
        { status: 400 }
      );
    }

    // NEW: Validate features and specs

    if (!Array.isArray(features) || !Array.isArray(specs)) {
      return Response.json(
        { error: "Features and specs must be arrays" },
        { status: 400 }
      );
    }

    // ==========================================
    // NEW: Validate optional video URL
    // ==========================================

    let validatedVideoUrl = null;

    const hasVideoUrl = Object.prototype.hasOwnProperty.call(
      body,
      "video_url"
    );

    if (hasVideoUrl && video_url !== null) {

      if (typeof video_url !== "string") {
        return Response.json(
          { error: "Video URL must be a string" },
          { status: 400 }
        );
      }

      validatedVideoUrl = video_url.trim() || null;
    }

    if (validatedVideoUrl) {

      if (validatedVideoUrl.length > 1000) {
        return Response.json(
          {
            error: "Video URL must not exceed 1000 characters",
          },
          { status: 400 }
        );
      }

      try {
        const parsedUrl = new URL(validatedVideoUrl);

        if (parsedUrl.protocol !== "https:") {
          throw new Error("Invalid protocol");
        }

        if (parsedUrl.username || parsedUrl.password) {
          throw new Error("URL credentials are not allowed");
        }

      } catch {
        return Response.json(
          { error: "Please enter a valid HTTPS video URL" },
          { status: 400 }
        );
      }
    }

    // ==========================================
    // Establish database connection
    // ==========================================

    conn = await pool.getConnection();

    await conn.beginTransaction();

    // ==========================================
    // 1. Make sure product exists
    // ==========================================

    // UPDATED: Retrieve existing video URL

    const existing = await conn.query(
      `
        SELECT id, video_url
        FROM products
        WHERE id = ?
        FOR UPDATE
      `,
      [productId]
    );

    if (existing.length === 0) {
      await conn.rollback();

      return Response.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    // NEW: Preserve existing video URL if omitted

    const finalVideoUrl = hasVideoUrl
      ? validatedVideoUrl
      : existing[0].video_url;

    // ==========================================
    // 2. Update main product
    // ==========================================

    // UPDATED: Include video_url in UPDATE query

    await conn.query(
      `
        UPDATE products
        SET
          name = ?,
          slug = ?,
          description = ?,
          product_type = ?,
          product_category = ?,
          image_key = ?,
          video_url = ?
        WHERE id = ?
      `,
      [
        name.trim(),
        slug.trim(),
        description,
        productType,
        productCategory,
        imageKey,
        finalVideoUrl, // NEW
        productId,
      ]
    );

    // ==========================================
    // 3. Delete old features
    // ==========================================

    await conn.query(
      `
        DELETE FROM product_features
        WHERE product_id = ?
      `,
      [productId]
    );

    // ==========================================
    // 4. Delete old specifications
    // ==========================================

    await conn.query(
      `
        DELETE FROM product_specs
        WHERE product_id = ?
      `,
      [productId]
    );

    // ==========================================
    // 5. Insert new features
    // ==========================================

    for (let i = 0; i < features.length; i++) {
      const feature = features[i];

      if (!feature?.trim()) continue;

      await conn.query(
        `
          INSERT INTO product_features (
            product_id,
            feature_text,
            sort_order
          )
          VALUES (?, ?, ?)
        `,
        [productId, feature.trim(), i]
      );
    }

    // ==========================================
    // 6. Insert new specifications
    // ==========================================

    for (let i = 0; i < specs.length; i++) {
      const spec = specs[i];

      if (!spec?.key?.trim() || !spec?.value?.trim()) {
        continue;
      }

      await conn.query(
        `
          INSERT INTO product_specs (
            product_id,
            spec_key,
            spec_value,
            sort_order
          )
          VALUES (?, ?, ?, ?)
        `,
        [
          productId,
          spec.key.trim(),
          spec.value.trim(),
          i,
        ]
      );
    }

    // ==========================================
    // 7. Commit transaction
    // ==========================================

    await conn.commit();

    return Response.json({
      message: "Product updated successfully",
      id: productId,
      video_url: finalVideoUrl, // NEW
    });

  } catch (error) {

    if (conn) {
      await conn.rollback();
    }

    console.error("PUT product error:", error);

    // NEW: Handle duplicate slug

    if (error.code === "ER_DUP_ENTRY") {
      return Response.json(
        { error: "A product with this slug already exists" },
        { status: 409 }
      );
    }

    return Response.json(
      { error: "Failed to update product" },
      { status: 500 }
    );

  } finally {

    if (conn) conn.release();

  }
}


// ==========================================
// DELETE /api/products/:id
// ==========================================

export async function DELETE(request, { params }) {
  const access = await requireAuth();

  if (access.error) {
    return access.error;
  }

  let conn;

  try {
    const { id } = await params;
    const productId = parseProductId(id);

    if (!productId) {
      return Response.json(
        { error: "Invalid product ID" },
        { status: 400 }
      );
    }

    conn = await pool.getConnection();

    const result = await conn.query(
      `
        DELETE FROM products
        WHERE id = ?
      `,
      [productId]
    );

    if (Number(result.affectedRows) === 0) {
      return Response.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    return Response.json({
      message: "Product deleted successfully",
    });

  } catch (error) {
    console.error("DELETE product error:", error);

    return Response.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );

  } finally {
    if (conn) conn.release();
  }
}

