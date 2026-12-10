
import pool from "@/lib/db";

// ==========================================
// GET /api/products/slug/:slug
// ==========================================

export async function GET(request, { params }) {
  let conn;

  try {
    const { slug } = await params;

    if (!slug || !slug.trim()) {
      return Response.json(
        { error: "Invalid product slug" },
        { status: 400 }
      );
    }

    conn = await pool.getConnection();

    // Get product by unique slug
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
        WHERE slug = ?
      `,
      [slug]
    );

    if (products.length === 0) {
      return Response.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    const product = products[0];
    const productId = product.id;

    // Get product features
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

    // Get product specifications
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
        ...product,

        id: Number(product.id),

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
    console.error("GET product by slug error:", error);

    return Response.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );

  } finally {
    if (conn) conn.release();
  }
}
