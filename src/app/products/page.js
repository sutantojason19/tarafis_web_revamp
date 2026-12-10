
"use client";

// REMOVED: Unused imports from the original page.
// import Image from "next/image";
// import Link from "next/link";
import { useState, useEffect, useCallback, useMemo } from "react";
import { useSession } from "next-auth/react";

import ProductSearchPanel from "@/components/ProductSearchPanel/ProductSearchPanel";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import Modal from "@/components/FormModal/Modal";
import Dropdown from "@/components/Dropdown/Dropdown";
import BulletInput from "@/components/BulletInput/BulletInput";


const PRODUCT_TYPES = [
  { value: "consumables", label: "Consumables" },
  { value: "equipment", label: "Equipment" },
  { value: "license_holding", label: "License Holding" },
];

const PLACEHOLDER_IMAGE = "/product-placeholder.png";

// Converts product names into URL-friendly slugs.
function createSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Read JSON responses and surface API errors.
async function readApiResponse(response) {
  const data = await response.json().catch(() => ({}));

  console.log("API Response Debug:", {
    url: response.url,
    status: response.status,
    statusText: response.statusText,
    data,
    allowedMethods: response.headers.get("allow"),
  });

  if (!response.ok) {
    throw new Error(
      data.error ||
      data.message ||
      `Request failed (${response.status}) at ${response.url}`
    );
  }

  return data;
}

// Upload a product image directly to AWS S3.

async function uploadProductImage(file) {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];


  try {
    // STEP 0: Validate file

    if (!file) {
      throw new Error("No image file provided");
    }

    if (!allowedTypes.includes(file.type)) {
      throw new Error(
        "Only JPEG, PNG, and WebP images are supported"
      );
    }

    // STEP 1: Request presigned URL

    let presignResponse;

    try {
      presignResponse = await fetch("/api/images/presign", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify({
          fileName: file.name,
          contentType: file.type,
        }),
      });
    } catch (error) {
      console.error("[STEP 1 FAILED] Network error", error);
      throw error;
    }


    const presignData = await readApiResponse(presignResponse);

    const { uploadUrl, imageKey } = presignData;


    if (!uploadUrl || !imageKey) {
      console.error(
        "[STEP 2 FAILED] Invalid presign response",
        {
          returnedFields: Object.keys(presignData),
        }
      );

      throw new Error("Invalid S3 presign response");
    }

    // STEP 3: Upload image to S3
    let uploadResponse;

    try {
      uploadResponse = await fetch(uploadUrl, {
        method: "PUT",
        headers: {
          "Content-Type": file.type,
        },
        body: file,
      });
    } catch (error) {
      console.error(
        "[STEP 3 FAILED] S3 network request failed",
        error
      );

      console.warn(
        "Possible causes: S3 CORS, network failure, " +
        "expired presigned URL, or request mismatch."
      );

      throw error;
    }

    if (!uploadResponse.ok) {
      const errorBody = await uploadResponse
        .text()
        .catch(() => "Unable to read S3 error response");

      console.error("[STEP 3 FAILED] S3 rejected upload", {
        status: uploadResponse.status,
        errorBody,
      });

      throw new Error(
        `S3 upload failed (${uploadResponse.status})`
      );
    }

    // STEP 4: Success
    return imageKey;

  } catch (error) {
    console.error("[UPLOAD FAILED]", {
      name: error.name,
      message: error.message,
      stack: error.stack,
    });

    throw error;

  } finally {
    console.groupEnd();
  }
}

// Resolve a product's S3 key into a displayable URL.

async function resolveProductImage(product) {

  try {

    if (!product.image_key) {
      console.warn("[STEP 1] No image key found");

      return {
        ...product,
        image_url: null,
      };
    }

    const endpoint =
      `/api/images?key=${encodeURIComponent(product.image_key)}`;

    console.log("[STEP 2] Fetching image URL", {
      endpoint,
      method: "GET",
    });

    let response;

    try {
      response = await fetch(endpoint, {
        cache: "no-store",
      });
    } catch (error) {
      console.error(
        "[STEP 2 FAILED] Network request failed",
        error
      );
      throw error;
    }

    const data = await readApiResponse(response);

    if (!data.imageUrl) {
      console.warn(
        "[STEP 4] API returned no imageUrl"
      );
    }

    return {
      ...product,
      image_url: data.imageUrl || null,
    };

  } catch (error) {
    console.error("[IMAGE RESOLUTION FAILED]", {
      productId: product.id,
      name: error.name,
      message: error.message,
      stack: error.stack,
    });

    return {
      ...product,
      image_url: null,
    };

  } finally {
    console.groupEnd();
  }
}

export default function ProductsPage() {
  // Existing form state.
  const [features, setFeatures] = useState([]);
  const [productType, setProdType] = useState("");
  const [specs, setSpecs] = useState([]);
  const [open, setOpen] = useState(false);

  // Product catalog state.
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchFilters, setSearchFilters] = useState({
    query: "",
    category: "",
    brand: "",
  });

  // Add Product form state.
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // REPLACED: Only the session status is needed here.
  const { status } = useSession();
  const isLoggedIn = status === "authenticated";

  // ============================================
// FILTER PRODUCTS
// ============================================

const filteredProducts = useMemo(() => {
  const normalize = (value) =>
    String(value ?? "").trim().toLowerCase();

  const query = normalize(searchFilters.query);
  const category = normalize(searchFilters.category);
  const brand = normalize(searchFilters.brand);

  return products.filter((product) => {
      // Match search query against product information
      const matchesQuery =
        !query ||
        [
          product.name,
          product.description,
          product.product_type,
          product.product_category,
          product.brand,
        ].some((value) =>
          normalize(value).includes(query)
        );

      // Match product type
      const matchesCategory =
        !category ||
        normalize(product.product_type) === category;

      // Match brand
      const matchesBrand =
        !brand ||
        normalize(product.brand) === brand;

      return (
        matchesQuery &&
        matchesCategory &&
        matchesBrand
      );
    });
  }, [products, searchFilters]);

  // ============================================
  // GET /api/products
  // ============================================

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/products", {
        cache: "no-store",
      });

      const data = await readApiResponse(response);

      // Resolve S3 image URLs for each product.
      const productsWithImages = await Promise.all(
        (data.products ?? []).map(resolveProductImage)
      );

      setProducts(productsWithImages);
    } catch (err) {
      console.error("Fetch products error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch products when the page loads.
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // ============================================
  // Reset Add Product form
  // ============================================

  function resetForm() {
    setName("");
    setDescription("");
    setProductCategory("");
    setProdType("");
    setFeatures([]);
    setSpecs([]);
    setImageFile(null);
    setFormError("");
  }

  function closeModal() {
    if (submitting) return;

    setOpen(false);
    resetForm();
  }

  // ============================================
  // POST /api/products
  // ============================================

  
async function handleSubmit(event) {
  event.preventDefault();

  if (submitting) {
    console.warn("[SUBMIT] Already submitting");
    return;
  }

  console.group("PRODUCT CREATION DEBUG");

  let currentStep = "initialization";
  let productCreated = false;

  setSubmitting(true);
  setFormError("");
  setSuccessMessage("");

  try {
    // ==========================================
    // STEP 1: Validate authentication and name
    // ==========================================
    currentStep = "validation";

    if (!isLoggedIn) {
      throw new Error(
        "You must be logged in to add products"
      );
    }

    if (!name.trim()) {
      throw new Error("Product name is required");
    }

    const slug = createSlug(name);

    if (!slug) {
      throw new Error("Invalid product name");
    }

    // ==========================================
    // STEP 2: Format features
    // ==========================================
    currentStep = "formatting features";


    const formattedFeatures = features
      .filter(
        (feature) =>
          typeof feature === "string" &&
          feature.trim()
      )
      .map((feature) => feature.trim());

    // ==========================================
    // STEP 3: Format specifications
    // ==========================================
    currentStep = "formatting specifications";

    const formattedSpecs = specs.map((spec) => {
      if (
        spec &&
        typeof spec === "object" &&
        !Array.isArray(spec)
      ) {
        return {
          key: String(spec.key ?? "").trim(),
          value: String(spec.value ?? "").trim(),
        };
      }

      if (typeof spec === "string") {
        const separatorIndex = spec.indexOf(":");

        if (separatorIndex === -1) {
          return null;
        }

        return {
          key: spec.slice(0, separatorIndex).trim(),
          value: spec.slice(separatorIndex + 1).trim(),
        };
      }

      return null;
    });

    if (
      formattedSpecs.some(
        (spec) =>
          !spec ||
          !spec.key ||
          !spec.value
      )
    ) {
      throw new Error(
        'Specifications must use "Key: Value" format'
      );
    }

    // ==========================================
    // STEP 4: Upload image to AWS S3
    // ==========================================
    currentStep = "S3 image upload";

    let imageKey = null;

    if (imageFile) {

      try {
        imageKey = await uploadProductImage(imageFile);

        console.log("[STEP 4 SUCCESS]", {
          imageKey,
        });
      } catch (uploadError) {
        console.error("[STEP 4 FAILED]", {
          name: uploadError.name,
          message: uploadError.message,
          stack: uploadError.stack,
        });

        throw new Error(
          `S3 image upload failed: ${uploadError.message}`,
          { cause: uploadError }
        );
      }
    } else {
      console.log(
        "[STEP 4 SKIPPED] No image selected"
      );
    }

    // ==========================================
    // STEP 5: Construct and inspect payload
    // ==========================================
    currentStep = "payload construction";

    const payload = {
      name: name.trim(),
      slug,
      description: description.trim() || null,
      productType: productType || null,
      productCategory: productCategory.trim() || null,
      imageKey,
      features: formattedFeatures,
      specs: formattedSpecs,
    };

    console.table(
      payload.features.map((feature, index) => ({
        sort_order: index,
        feature_text: feature,
      }))
    );

    console.log("[product_specs] Specifications being sent:", {
      count: payload.specs.length,
      data: payload.specs,
    });

    console.table(
      payload.specs.map((spec, index) => ({
        sort_order: index,
        spec_key: spec.key,
        spec_value: spec.value,
      }))
    );

    if (payload.features.length === 0) {
      console.warn(
        "[WARNING] No features will be sent to product_features"
      );
    }

    if (payload.specs.length === 0) {
      console.warn(
        "[WARNING] No specifications will be sent to product_specs"
      );
    }

    console.groupEnd();

    // ==========================================
    // STEP 6: Send POST request to Next.js API
    // ==========================================
    currentStep = "POST /api/products";

    console.log(
      "[STEP 6] Sending product to /api/products"
    );

    let response;

    try {
      response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify(payload),
      });
    } catch (networkError) {
      console.error(
        "[STEP 6 FAILED] Network request failed",
        {
          name: networkError.name,
          message: networkError.message,
          stack: networkError.stack,
        }
      );

      throw new Error(
        `Network error while creating product: ${networkError.message}`,
        { cause: networkError }
      );
    }


   // ==========================================
   // STEP 7: Parse and verify API response
   // ==========================================
currentStep = "API response and database verification";

let result;

try {
  result = await readApiResponse(response);
} catch (apiError) {
  console.error("[STEP 7 FAILED]", {
    status: response.status,
    message: apiError.message,
  });

  throw apiError;
}

  const hasFeatureCounts =
    Number.isInteger(result.featuresInserted) &&
    Number.isInteger(result.verifiedFeatures);

  const hasSpecCounts =
    Number.isInteger(result.specsInserted) &&
    Number.isInteger(result.verifiedSpecs);

  if (!hasFeatureCounts || !hasSpecCounts) {
    console.warn(
      "[DATABASE VERIFICATION UNAVAILABLE] " +
      "Backend did not return complete insertion counts."
    );
  } else {
    const featuresMatch =
      result.featuresInserted === formattedFeatures.length &&
      result.verifiedFeatures === formattedFeatures.length;

    const specsMatch =
      result.specsInserted === formattedSpecs.length &&
      result.verifiedSpecs === formattedSpecs.length;

    if (featuresMatch) {
      console.log(
        "[product_features SUCCESS] All features verified"
      );
    } else {
      console.error(
        "[product_features MISMATCH] Expected:",
        formattedFeatures.length,
        "Inserted:",
        result.featuresInserted,
        "Verified:",
        result.verifiedFeatures
      );
    }

    if (specsMatch) {
      console.log(
        "[product_specs SUCCESS] All specifications verified"
      );
    } else {
      console.error(
        "[product_specs MISMATCH] Expected:",
        formattedSpecs.length,
        "Inserted:",
        result.specsInserted,
        "Verified:",
        result.verifiedSpecs
      );
    }
  }

  console.groupEnd();

  productCreated = true;

    // ==========================================
    // STEP 8: Reset form and close modal
    // ==========================================
    currentStep = "form reset";

    resetForm();
    setOpen(false);

    setSuccessMessage(
      "Product created successfully."
    );

    console.log("[STEP 8 SUCCESS] Form reset");

    // ==========================================
    // STEP 9: Refresh product catalog
    // ==========================================
    currentStep = "catalog refresh";

    try {

      await fetchProducts();

    } catch (refreshError) {
      console.error(
        "[STEP 9 FAILED] Catalog refresh error:",
        refreshError
      );

      setSuccessMessage(
        "Product created, but catalog refresh failed."
      );
    }

  } catch (error) {
    console.error("PRODUCT CREATION FAILED", {
      step: currentStep,
      name: error.name,
      message: error.message,
      stack: error.stack,
      cause: error.cause,
    });

    if (productCreated) {
      setSuccessMessage(
        "Product was created, but a later step failed."
      );
    } else {
      setFormError(
        `Failed at ${currentStep}: ${error.message}`
      );
    }

  } finally {
    console.log("[FINAL] Submission finished", {
      lastStep: currentStep,
      productCreated,
    });

    setSubmitting(false);
    console.groupEnd();
  }
}


  return (
    <main className="w-full min-w-0 font-sans">
      {/* ============================================
          HERO SECTION - Original design preserved
          ============================================ */}

      <section
        className="relative flex flex-col items-center justify-center w-full min-h-[420px] sm:min-h-[480px] lg:min-h-[594px] bg-cover bg-center bg-no-repeat px-4 sm:px-6 lg:px-8 py-12 md:py-16 text-center"
        style={{
          backgroundImage: "url('/products_hero.png')",
        }}
      >
        <div className="relative z-10 w-full min-w-0 max-w-6xl mx-auto">
          <h1
            className="font-bold text-white tracking-tight
              text-3xl sm:text-4xl md:text-5xl lg:text-[64px]
              leading-tight"
          >
            <span className="block">
              Comprehensive Medical Solutions for
            </span>
            <span className="block">
              Professional Excellence
            </span>
          </h1>

          <p
            className="
              mt-4 md:mt-6 max-w-3xl mx-auto
              text-white text-sm sm:text-base md:text-lg
              leading-relaxed font-normal
              px-0 sm:px-4
            "
          >
            PT Tarafis Anugerah Medika provides a curated
            selection of medical equipment and consumables,
            backed by expert regulatory support to meet the
            evolving needs of Indonesia’s healthcare industry.
          </p>
        </div>
      </section>

      {/* ============================================
          PRODUCT CATALOG
          ============================================ */}

      <div className="bg-white w-full py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <h2 className="text-black text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight">
            Our Products
          </h2>
        </div>

        <div className="mx-auto w-full min-w-0 max-w-[1200px]">
          <ProductSearchPanel onSearch={setSearchFilters} products={products} />
        </div>

        {successMessage && (
          <div
            role="status"
            className="mx-auto mt-6 max-w-[1200px] rounded-lg
              bg-green-50 border border-green-200
              p-4 text-green-700"
          >
            {successMessage}
          </div>
        )}

        <div
          className="mt-6 md:mt-8 mx-auto w-full min-w-0 max-w-[1200px]
            grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
            xl:grid-cols-4 gap-4 md:gap-5"
        >
          {loading && (
            <p className="col-span-full text-center text-gray-500">
              Loading products...
            </p>
          )}

          {error && (
            <div className="col-span-full text-center">
              <p className="break-words text-red-600">{error}</p>

              <button
                type="button"
                onClick={fetchProducts}
                className="mt-3 rounded-lg bg-blue-600
                  px-4 py-2 text-white"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <p className="col-span-full text-center text-gray-500">
              No products available.
            </p>
          )}

          {!loading && !error && products.length > 0 && filteredProducts.length === 0 && (
            <p className="col-span-full text-center text-gray-500">
              No products match your search.
            </p>
          )}

          {!loading &&
            !error &&
            filteredProducts.map((product) => (
              <div key={product.id} className="w-full min-w-0">
              <ProductCard
                product={{
                  ...product,
                  title: product.name,
                  type: product.product_type,
                  image:
                    product.image_url || PLACEHOLDER_IMAGE,
                }}
              />
              </div>
            ))}
        </div>

        {/* ============================================
            ADD PRODUCT BUTTON
            ============================================ */}

        {isLoggedIn && (
          <div className="flex justify-center mt-10">
            <button
              type="button"
              onClick={() => {
                setFormError("");
                setOpen(true);
              }}
              className="w-full max-w-xs sm:w-auto min-h-12 rounded-xl bg-blue-600 px-6 sm:px-10 py-3
                text-white font-medium shadow
                hover:bg-blue-700"
            >
              Add Product
            </button>
          </div>
        )}

        {/* ============================================
            ADD PRODUCT MODAL
            ============================================ */}

        <Modal isOpen={open} onClose={closeModal}>
          <h2 className="text-xl font-bold">
            Add Product
          </h2>

          {/* REMOVED:
              <form className="mt-4 w-full min-w-0 space-y-4">
             REPLACED: Form now submits through handleSubmit.
          */}

          <form
            onSubmit={handleSubmit}
            className="mt-4 w-full min-w-0 space-y-4"
          >
            {/* Product Name */}

            <input
              type="text"
              placeholder="Product Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={255}
              className="block w-full min-w-0 max-w-full rounded-lg border p-3 text-base"
            />

            {/* Product Image */}

            <div>
              <label
                htmlFor="product-image"
                className="mb-2 block font-medium"
              >
                Card Image
              </label>

              <input
                id="product-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) =>
                  setImageFile(e.target.files?.[0] ?? null)
                }
                className="block w-full min-w-0 max-w-full rounded-lg border p-3 text-base"
              />

              {imageFile && (
                <p className="mt-1 break-all text-sm text-gray-500">
                  Selected: {imageFile.name}
                </p>
              )}
            </div>

            {/* Product Category */}

            <input
              type="text"
              placeholder="Product Category"
              value={productCategory}
              onChange={(e) =>
                setProductCategory(e.target.value)
              }
              className="block w-full min-w-0 max-w-full rounded-lg border p-3 text-base"
            />

            {/* Product Description */}

            <textarea
              placeholder="Product Description"
              rows={4}
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              className="block w-full min-w-0 max-w-full resize-none rounded-lg border p-3 text-base"
            />

            {/* Key Features */}

            <BulletInput
              label="Key Features"
              value={features}
              onChange={setFeatures}
            />

            {/* Technical Specifications */}

            <BulletInput
              label="Technical Specifications"
              value={specs}
              onChange={setSpecs}
            />

            <p className="text-xs text-gray-500">
              Enter specifications as Key: Value,
              for example Display: 12 inches.
            </p>

            {/* Product Type */}

            <div className="w-full min-w-0 max-w-sm space-y-4">
              <Dropdown
                label="Product Type"
                items={PRODUCT_TYPES}
                value={productType}
                onChange={setProdType}
                placeholder="Choose type"
              />
            </div>

            {/* Form Error */}

            {formError && (
              <p
                role="alert"
                className="break-words text-sm text-red-600"
              >
                {formError}
              </p>
            )}

            {/* Submit Button */}

            {/* REMOVED:
                <button className="w-full rounded-lg bg-blue-600 py-2 text-white">
                  Submit
                </button>
            */}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-blue-600
                min-h-12 py-3 text-white hover:bg-blue-700
                disabled:cursor-not-allowed
                disabled:opacity-50"
            >
              {submitting
                ? "Creating Product..."
                : "Submit"}
            </button>
          </form>
        </Modal>
      </div>
    </main>
  );
}

