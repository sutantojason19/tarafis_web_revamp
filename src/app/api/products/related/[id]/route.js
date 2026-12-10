import pool from "@/lib/db";

// ==========================================
// GET /api/products/related/:id
// ==========================================

export async function GET(request, { params }) {
  let conn;

  try {
    const { id } = await params;
    const productId = Number(id);

    if (
      !Number.isSafeInteger(productId) ||
      productId <= 0
    ) {
      return Response.json(
        { error: "Invalid product ID" },
        { status: 400 }
      );
    }

    conn = await pool.getConnection();

    // Get current product's classification
    const currentProducts = await conn.query(
      `
        SELECT product_type, product_category
        FROM products
        WHERE id = ?
      `,
      [productId]
    );

    if (currentProducts.length === 0) {
      return Response.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    const current = currentProducts[0];

    // Prioritize same category, then same type.
    // Exclude the current product.
    const relatedProducts = await conn.query(
      `
        SELECT
          id,
          name,
          slug,
          description,
          product_type,
          product_category,
          image_key,
          video_url
        FROM products
        WHERE id != ?
        ORDER BY
          CASE
            WHEN product_category = ? THEN 0
            WHEN product_type = ? THEN 1
            ELSE 2
          END,
          name ASC
        LIMIT 4
      `,
      [
        productId,
        current.product_category,
        current.product_type,
      ]
    );

    return Response.json({
      products: relatedProducts.map((product) => ({
        ...product,
        id: Number(product.id),
      })),
    });

  } catch (error) {
    console.error("GET related products error:", error);

    return Response.json(
      { error: "Failed to fetch related products" },
      { status: 500 }
    );

  } finally {
    if (conn) conn.release();
  }
}
