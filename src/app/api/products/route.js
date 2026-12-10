import pool from "@/lib/db";
import { requireAuth } from "@/lib/requireAuth";

// ============================================
// POST /api/products
// Create product + features + specs
// ============================================

export async function POST(request) {
   
  const access = await requireAuth();
  if (access.error) {
    return access.error;
  }

  let conn;

  try {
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
    } = body;

    // Basic validation
    if (!name?.trim()) {
      return Response.json(
        { error: "Product name is required" },
        { status: 400 }
      );
    }

    if (!slug?.trim()) {
      return Response.json(
        { error: "Product slug is required" },
        { status: 400 }
      );
    }

    if (!Array.isArray(features) || !Array.isArray(specs)) {
      return Response.json(
        { error: "Features and specs must be arrays" },
        { status: 400 }
      );
    }

    conn = await pool.getConnection();

    await conn.beginTransaction();

    // -----------------------------
    // 1. Insert product
    // -----------------------------

    const productResult = await conn.query(
      `
        INSERT INTO products (
          name,
          slug,
          description,
          product_type,
          product_category,
          image_key
        )
        VALUES (?, ?, ?, ?, ?, ?)
      `,
      [
        name.trim(),
        slug.trim(),
        description,
        productType,
        productCategory,
        imageKey,
      ]
    );

    const productId = Number(productResult.insertId);

    // -----------------------------
    // 2. Insert features
    // -----------------------------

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

    // -----------------------------
    // 3. Insert specifications
    // -----------------------------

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

    await conn.commit();

    return Response.json(
      {
        message: "Product created successfully",
        id: productId,
      },
      { status: 201 }
    );
  } catch (error) {
    if (conn) {
      await conn.rollback();
    }

    console.error("POST /api/products error:", error);

    // Duplicate slug
    if (error.code === "ER_DUP_ENTRY") {
      return Response.json(
        { error: "A product with this slug already exists" },
        { status: 409 }
      );
    }

    return Response.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  } finally {
    if (conn) conn.release();
  }
}


// ============================================
// GET /api/products
// List products
// ============================================


export async function GET() {
  let conn;

  try {
    conn = await pool.getConnection();

    const products = await conn.query(`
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
      ORDER BY created_at DESC
    `);

    // Convert BigInt IDs into regular numbers
    const formattedProducts = products.map((product) => ({
      ...product,
      id: Number(product.id),
    }));

    return Response.json({
      products: formattedProducts,
    });

  } catch (error) {
    console.error("GET /api/products error:", error);

    return Response.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  } finally {
    if (conn) conn.release();
  }
}
