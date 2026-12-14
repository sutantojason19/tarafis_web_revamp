// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { ProductCard } from "@/components/ProductCard/ProductCard";
// import { use, useEffect, useState } from "react";
// import VideoModal from "@/components/VideoModal/VideoModal";

// export default function Product({ params }) {
//   const { slug } = use(params);

//   const [product, setProduct] = useState(null);
//   const [imageUrl, setImageUrl] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [relatedProducts, setRelatedProducts] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [activeVideoUrl, setActiveVideoUrl] = useState(null);

//   const handleOpen = (url) => {
//     setActiveVideoUrl(url);
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setActiveVideoUrl(null);
//   };

//   // ==========================================
//   // Fetch product details using slug
//   // ==========================================

//   useEffect(() => {
//     const controller = new AbortController();

//     async function fetchProduct() {
//       try {
//         setLoading(true);
//         setError(null);
//         setProduct(null);
//         setImageUrl(null);

//         const response = await fetch(
//           `/api/products/slug/${encodeURIComponent(slug)}`,
//           { signal: controller.signal }
//         );

//         if (!response.ok) {
//           if (response.status === 404) {
//             throw new Error("Product not found");
//           }

//           throw new Error("Failed to fetch product");
//         }

//         const data = await response.json();
//         const fetchedProduct = data.product;

//         if (controller.signal.aborted) return;

//         setProduct(fetchedProduct);

//         // ==========================================
//         // Fetch image from existing S3 image endpoint
//         // ==========================================

//         if (fetchedProduct.image_key) {
//           try {
//             const imageResponse = await fetch(
//               `/api/images?key=${encodeURIComponent(
//                 fetchedProduct.image_key
//               )}`,
//               { signal: controller.signal }
//             );

//             if (imageResponse.ok) {
//               const imageData = await imageResponse.json();

//               if (!controller.signal.aborted) {
//                 setImageUrl(imageData.imageUrl || null);
//               }
//             }
//           } catch (imageError) {
//             if (imageError.name === "AbortError") return;

//             console.error(
//               "Failed to fetch product image:",
//               imageError
//             );
//           }
//         }
//       } catch (err) {
//         if (err.name === "AbortError") return;

//         console.error("Fetch product error:", err);
//         setError(err.message);
//       } finally {
//         if (!controller.signal.aborted) {
//           setLoading(false);
//         }
//       }
//     }

//     fetchProduct();

//     return () => controller.abort();
//   }, [slug]);


// useEffect(() => {
//   if (!product?.id) return;

//   const controller = new AbortController();

//   async function fetchRelatedProducts() {
//     try {
//       const response = await fetch(
//         `/api/products/related/${product.id}`,
//         { signal: controller.signal }
//       );

//       if (!response.ok) {
//         throw new Error("Failed to fetch related products");
//       }

//       const data = await response.json();

//       // Resolve each product's S3 image
//       const productsWithImages = await Promise.all(
//         data.products.map(async (item) => {
//           let imageUrl = "/chair_prod.png";

//           if (item.image_key) {
//             try {
//               const imageResponse = await fetch(
//                 `/api/images?key=${encodeURIComponent(
//                   item.image_key
//                 )}`,
//                 { signal: controller.signal }
//               );

//               if (imageResponse.ok) {
//                 const imageData = await imageResponse.json();
//                 imageUrl = imageData.imageUrl || imageUrl;
//               }
//             } catch (error) {
//               if (error.name === "AbortError") throw error;
//               console.error("Related product image error:", error);
//             }
//           }

//           return {
//             id: item.id,
//             slug: item.slug,
//             title: item.name,
//             image: imageUrl,
//             description: item.description || "",
//             category: item.product_category || "",
//             brand: "",
//             ctaLabel: "View product",
//           };
//         })
//       );

//       if (!controller.signal.aborted) {
//         setRelatedProducts(productsWithImages);
//       }

//     } catch (error) {
//       if (error.name !== "AbortError") {
//         console.error("Related products error:", error);
//       }
//     }
//   }

//   fetchRelatedProducts();

//   return () => controller.abort();
// }, [product?.id]);

//   // ==========================================
//   // Loading state
//   // ==========================================

//   if (loading) {
//     return (
//       <main className="flex min-h-[60vh] items-center justify-center bg-white">
//         <p className="text-gray-500">
//           Loading product details...
//         </p>
//       </main>
//     );
//   }

//   // ==========================================
//   // Error state
//   // ==========================================

//   if (error || !product) {
//     return (
//       <main className="flex min-h-[60vh] flex-col items-center justify-center gap-5 bg-white px-4">
//         <h1 className="max-w-full break-words text-center text-2xl font-bold text-gray-900">
//           {error || "Product not found"}
//         </h1>

//         <Link href="/products" className="inline-flex min-h-11 items-center justify-center rounded-full bg-gray-500 px-6 py-3 text-sm font-medium text-white">
//           Back to Products
//         </Link>
//       </main>
//     );
//   }

//   const capitalizeFirst = (text) => {
//   if (!text) return "";
//   return text.charAt(0).toUpperCase() + text.slice(1);
// };

//   // ==========================================
//   // Product detail page
//   // ==========================================

//   return (
//     <main className="w-full min-w-0 bg-white">

//       {/* Page container */}
//       <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">

//         {/* Top section: image + content */}
//         <section className="grid grid-cols-1 items-start gap-6 md:gap-8 lg:grid-cols-12 lg:gap-10">

//           {/* Left: Image card */}
//           <div className="mx-auto w-full min-w-0 max-w-xl lg:col-span-5 lg:max-w-none">
//             <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-[28px] border border-gray-100 bg-gray-50">

//               <div className="relative aspect-[4/3] w-full lg:aspect-square">
//                 <Image
//                   src={imageUrl || "/chair_prod.png"}
//                   alt={product.name}
//                   fill
//                   unoptimized={Boolean(imageUrl)}
//                   sizes="(max-width: 639px) 100vw, (max-width: 1023px) 576px, 500px"
//                   className="object-contain p-4 sm:p-6 lg:p-10"
//                   priority
//                 />
//               </div>

//             </div>
//           </div>

//           {/* Right: Content */}
//           <div className="min-w-0 lg:col-span-7">

//             {/* Chips */}
//             <div className="flex flex-wrap gap-2 sm:gap-3">

//               {product.product_type && (
//                 <span className="inline-flex min-h-9 min-w-0 max-w-full items-center break-all rounded-full bg-[#DFE7F1] px-3 py-2 text-xs sm:px-5 sm:text-sm font-semibold text-[#3966A8] capitalize">
//                   {capitalizeFirst(product.product_type)}
//                 </span>
//               )}

//               {product.product_category && (
//                 <span className="inline-flex min-h-9 min-w-0 max-w-full items-center break-all rounded-full bg-[#FDF7E1] px-3 py-2 text-xs sm:px-5 sm:text-sm font-semibold text-[#907626] capitalize">
//                   {capitalizeFirst(product.product_category)}
//                 </span>
//               )}

//             </div>

//             {/* Title */}
//             <h1 className="mt-4 break-words [overflow-wrap:anywhere] text-2xl leading-tight font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-[40px]">
//               {product.name}
//             </h1>

//             {/* Description */}
//             {product.description && (
//               <p className="mt-4 whitespace-pre-line [overflow-wrap:anywhere] text-sm leading-relaxed text-gray-600 sm:text-base">
//                 {product.description}
//               </p>
//             )}

//             {/* Divider */}
//             <div className="mt-7 h-px w-full bg-gray-100" />

//             {/* Features and specifications */}
//             <div className="mt-5 space-y-5 sm:mt-7 sm:space-y-7">

//               {/* Features */}
//               {product.features?.length > 0 && (
//                 <div>
//                   <h3 className="text-[16px] font-bold text-gray-900">
//                     Key Features
//                   </h3>

//                   <ul className="mt-3 list-disc space-y-2 pl-5 [overflow-wrap:anywhere] text-sm leading-relaxed text-gray-600 sm:text-[15px]">
//                     {product.features.map((feature) => (
//                       <li key={feature.id}>
//                         {feature.text}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}

//               {/* Technical Specifications */}
//               {product.specs?.length > 0 && (
//                 <div>
//                   <h3 className="text-[16px] font-bold text-gray-900">
//                     Technical Specifications
//                   </h3>

//                   <ul className="mt-3 list-disc space-y-2 pl-5 [overflow-wrap:anywhere] text-sm leading-relaxed text-gray-600 sm:text-[15px]">
//                     {product.specs.map((spec) => (
//                       <li key={spec.id}>
//                         <span className="font-semibold text-gray-800">
//                           {spec.key}:
//                         </span>{" "}
//                         {spec.value}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}

//             </div>

//             {/* Responsive CTA buttons */}
//             <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:flex xl:flex-wrap">
//               <Link href="/contacts" className="inline-flex min-h-12 min-w-0 items-center justify-center rounded-full bg-[#FFC526] px-5 py-3 text-center text-sm font-medium text-gray-900 hover:brightness-95">
//                 Request Quote
//               </Link>
//               <Link href="/products" className="inline-flex min-h-12 min-w-0 items-center justify-center rounded-full bg-gray-500 px-5 py-3 text-center text-sm font-medium text-white hover:bg-gray-600">
//                 See All Products
//               </Link>
//               <button type="button" onClick={() => handleOpen(product.video_url)} className="inline-flex min-h-12 min-w-0 items-center justify-center rounded-full bg-[#2867AD] px-5 py-3 text-center text-sm font-medium text-white hover:brightness-95 sm:col-span-2">
//                 Watch Video
//               </button>
//             </div>

//           </div>

//         </section>
//       </div>

//       {/* Other Products */}
//       <section className="mt-6 w-full min-w-0 bg-gray-50 px-4 py-8 sm:px-6 md:py-12 lg:mt-10 lg:px-8">

//         <div className="mx-auto w-full min-w-0 max-w-[1200px]">
//         <div className="flex items-end justify-between gap-6">
//           <h2 className="text-[22px] font-extrabold text-gray-900 sm:text-[26px]">
//             Other Products
//           </h2>
//         </div>

//         <div className="mt-6 grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 xl:grid-cols-4">
//           {relatedProducts.map((p) => (
//             <div key={p.id} className="w-full min-w-0">
//               <ProductCard product={p} />
//             </div>
//           ))}
//         </div>

//         <div className="mt-6 sm:hidden">
//           <Link href="/products" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-gray-300 px-5 py-3 text-sm font-medium text-gray-900">
//             View all
//           </Link>
//         </div>

//         </div>
//       </section>

//         {/* Video Modal */}
//         <VideoModal
//           isOpen={open}
//           onClose={handleClose}
//           videoUrl={activeVideoUrl}
//         />

//     </main>
//   );
// }

"use client";

import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { use, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import DeleteConfirmModal from "@/components/DeleteConfirmModal/DeleteConfirmModal";
import VideoModal from "@/components/VideoModal/VideoModal";
import EditProductModal from "@/components/EditProductModal/EditProductModal";
import { Pencil, Trash2 } from "lucide-react";

export default function Product({ params }) {
  const { slug } = use(params);
  const router = useRouter();
  const { data: session, status } = useSession();
  // Adjust these roles to match the permissions in your API.
  const canManageProducts = status === "authenticated" &&
    ["admin", "editor"].includes(session?.user?.role);
  const [manageModal, setManageModal] = useState(null);
  const [revision, setRevision] = useState(0);

  async function deleteProduct() {
    const response = await fetch(`/api/products/${product.id}`, { method: "DELETE" });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || data.message || `Delete failed (${response.status})`);
    setManageModal(null);
    router.replace("/products");
  }

  const [product, setProduct] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [activeVideoUrl, setActiveVideoUrl] = useState(null);

  const handleOpen = (url) => {
    setActiveVideoUrl(url);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setActiveVideoUrl(null);
  };

  // ==========================================
  // Fetch product details using slug
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      try {
        setLoading(true);
        setError(null);
        setProduct(null);
        setImageUrl(null);

        const response = await fetch(
          `/api/products/slug/${encodeURIComponent(slug)}`,
          { signal: controller.signal, cache: "no-store" }
        );

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Product not found");
          }

          throw new Error("Failed to fetch product");
        }

        const data = await response.json();
        const fetchedProduct = data.product;

        if (controller.signal.aborted) return;

        setProduct(fetchedProduct);

        // ==========================================
        // Fetch image from existing S3 image endpoint
        // ==========================================

        if (fetchedProduct.image_key) {
          try {
            const imageResponse = await fetch(
              `/api/images?key=${encodeURIComponent(
                fetchedProduct.image_key
              )}`,
              { signal: controller.signal }
            );

            if (imageResponse.ok) {
              const imageData = await imageResponse.json();

              if (!controller.signal.aborted) {
                setImageUrl(imageData.imageUrl || null);
              }
            }
          } catch (imageError) {
            if (imageError.name === "AbortError") return;

            console.error(
              "Failed to fetch product image:",
              imageError
            );
          }
        }
      } catch (err) {
        if (err.name === "AbortError") return;

        console.error("Fetch product error:", err);
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => controller.abort();
  }, [slug, revision]);


useEffect(() => {
  if (!product?.id) return;

  const controller = new AbortController();

  async function fetchRelatedProducts() {
    try {
      const response = await fetch(
        `/api/products/related/${product.id}`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch related products");
      }

      const data = await response.json();

      // Resolve each product's S3 image
      const productsWithImages = await Promise.all(
        data.products.map(async (item) => {
          let imageUrl = "/chair_prod.png";

          if (item.image_key) {
            try {
              const imageResponse = await fetch(
                `/api/images?key=${encodeURIComponent(
                  item.image_key
                )}`,
                { signal: controller.signal }
              );

              if (imageResponse.ok) {
                const imageData = await imageResponse.json();
                imageUrl = imageData.imageUrl || imageUrl;
              }
            } catch (error) {
              if (error.name === "AbortError") throw error;
              console.error("Related product image error:", error);
            }
          }

          return {
            id: item.id,
            slug: item.slug,
            title: item.name,
            image: imageUrl,
            description: item.description || "",
            category: item.product_category || "",
            brand: "",
            ctaLabel: "View product",
          };
        })
      );

      if (!controller.signal.aborted) {
        setRelatedProducts(productsWithImages);
      }

    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Related products error:", error);
      }
    }
  }

  fetchRelatedProducts();

  return () => controller.abort();
}, [product?.id, revision]);

  // ==========================================
  // Loading state
  // ==========================================

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-white">
        <p className="text-gray-500">
          Loading product details...
        </p>
      </main>
    );
  }

  // ==========================================
  // Error state
  // ==========================================

  if (error || !product) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center gap-5 bg-white px-4">
        <h1 className="max-w-full break-words text-center text-2xl font-bold text-gray-900">
          {error || "Product not found"}
        </h1>

        <Link href="/products" className="inline-flex min-h-11 items-center justify-center rounded-full bg-gray-500 px-6 py-3 text-sm font-medium text-white">
          Back to Products
        </Link>
      </main>
    );
  }

  const capitalizeFirst = (text) => {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
};

  // ==========================================
  // Product detail page
  // ==========================================

  return (
    <main className="w-full min-w-0 bg-white">

      {/* Page container */}
      <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">

        {/* ADDED: Product management controls */}
        {/* Product Management Actions */}
        {canManageProducts && (
          <div className="
            mb-6
            flex flex-wrap items-center
            justify-end gap-3
          ">
            {/* Edit Product */}
            <button
              type="button"
              onClick={() => setManageModal("edit")}
              className="
                inline-flex items-center justify-center gap-2
                h-[44px] w-auto 
                rounded-lg
                bg-[#2867AD]
                px-4 py-4.5
                text-sm font-medium text-white
                shadow-sm
                cursor-pointer
                transition-colors duration-200
                hover:bg-[#20558F]
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-[#2867AD]
              "
            >
              <Pencil size={16} />
              Edit Product
            </button>

            {/* Delete Product */}
            <button
              type="button"
              onClick={() => setManageModal("delete")}
              className="inline-flex items-center justify-center gap-2 h-[44px] w-auto rounded-lg border border-red-300 bg-white px-4 py-4.5 text-sm font-medium text-red-600 cursor-pointer transition-colors duration-200 hover:bg-red-50 hover:border-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              <Trash2 size={16} />
              Delete Product
            </button>
          </div>
        )}

        {/* Top section: image + content */}
        <section className="grid grid-cols-1 items-start gap-6 md:gap-8 lg:grid-cols-12 lg:gap-10">

          {/* Left: Image card */}
          <div className="mx-auto w-full min-w-0 max-w-xl lg:col-span-5 lg:max-w-none">
            <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-[28px] border border-gray-100 bg-gray-50">

              <div className="relative aspect-[4/3] w-full lg:aspect-square">
                <Image
                  src={imageUrl || "/chair_prod.png"}
                  alt={product.name}
                  fill
                  unoptimized={Boolean(imageUrl)}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 576px, 500px"
                  className="object-contain p-4 sm:p-6 lg:p-10"
                  priority
                />
              </div>

            </div>
          </div>

          {/* Right: Content */}
          <div className="min-w-0 lg:col-span-7">

            {/* Chips */}
            <div className="flex flex-wrap gap-2 sm:gap-3">

              {product.product_type && (
                <span className="inline-flex min-h-9 min-w-0 max-w-full items-center break-all rounded-full bg-[#DFE7F1] px-3 py-2 text-xs sm:px-5 sm:text-sm font-semibold text-[#3966A8] capitalize">
                  {capitalizeFirst(product.product_type)}
                </span>
              )}

              {product.product_category && (
                <span className="inline-flex min-h-9 min-w-0 max-w-full items-center break-all rounded-full bg-[#FDF7E1] px-3 py-2 text-xs sm:px-5 sm:text-sm font-semibold text-[#907626] capitalize">
                  {capitalizeFirst(product.product_category)}
                </span>
              )}

            </div>

            {/* Title */}
            <h1 className="mt-4 break-words [overflow-wrap:anywhere] text-2xl leading-tight font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-[40px]">
              {product.name}
            </h1>

            {/* Description */}
            {product.description && (
              <p className="mt-4 whitespace-pre-line [overflow-wrap:anywhere] text-sm leading-relaxed text-gray-600 sm:text-base">
                {product.description}
              </p>
            )}

            {/* Divider */}
            <div className="mt-7 h-px w-full bg-gray-100" />

            {/* Features and specifications */}
            <div className="mt-5 space-y-5 sm:mt-7 sm:space-y-7">

              {/* Features */}
              {product.features?.length > 0 && (
                <div>
                  <h3 className="text-[16px] font-bold text-gray-900">
                    Key Features
                  </h3>

                  <ul className="mt-3 list-disc space-y-2 pl-5 [overflow-wrap:anywhere] text-sm leading-relaxed text-gray-600 sm:text-[15px]">
                    {product.features.map((feature) => (
                      <li key={feature.id}>
                        {feature.text}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technical Specifications */}
              {product.specs?.length > 0 && (
                <div>
                  <h3 className="text-[16px] font-bold text-gray-900">
                    Technical Specifications
                  </h3>

                  <ul className="mt-3 list-disc space-y-2 pl-5 [overflow-wrap:anywhere] text-sm leading-relaxed text-gray-600 sm:text-[15px]">
                    {product.specs.map((spec) => (
                      <li key={spec.id}>
                        <span className="font-semibold text-gray-800">
                          {spec.key}:
                        </span>{" "}
                        {spec.value}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>

            {/* Responsive CTA buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:flex xl:flex-wrap">
              <Link href="/contacts" className="inline-flex min-h-12 min-w-0 items-center justify-center rounded-full bg-[#FFC526] px-5 py-3 text-center text-sm font-medium text-gray-900 hover:brightness-95">
                Request Quote
              </Link>
              <Link href="/products" className="inline-flex min-h-12 min-w-0 items-center justify-center rounded-full bg-gray-500 px-5 py-3 text-center text-sm font-medium text-white hover:bg-gray-600">
                See All Products
              </Link>
              <button type="button" onClick={() => handleOpen(product.video_url)} className="inline-flex min-h-12 min-w-0 items-center justify-center rounded-full bg-[#2867AD] px-5 py-3 text-center text-sm font-medium text-white hover:brightness-95 sm:col-span-2">
                Watch Video
              </button>
            </div>

          </div>

        </section>
      </div>

      {/* Other Products */}
      <section className="mt-6 w-full min-w-0 bg-gray-50 px-4 py-8 sm:px-6 md:py-12 lg:mt-10 lg:px-8">

        <div className="mx-auto w-full min-w-0 max-w-[1200px]">
        <div className="flex items-end justify-between gap-6">
          <h2 className="text-[22px] font-extrabold text-gray-900 sm:text-[26px]">
            Other Products
          </h2>
        </div>

        <div className="mt-6 grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {relatedProducts.map((p) => (
            <div key={p.id} className="w-full min-w-0">
              <ProductCard product={p} />
            </div>
          ))}
        </div>

        <div className="mt-6 sm:hidden">
          <Link href="/products" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-gray-300 px-5 py-3 text-sm font-medium text-gray-900">
            View all
          </Link>
        </div>

        </div>
      </section>

        {/* ADDED: Management modals */}
        {canManageProducts && manageModal === "edit" && (
          <EditProductModal product={product} onClose={() => setManageModal(null)} onSaved={() => {
            setManageModal(null);
            setRevision(value => value + 1);
          }} />
        )}
        {canManageProducts && manageModal === "delete" && (
          <DeleteConfirmModal name={product.name} onClose={() => setManageModal(null)} onConfirm={deleteProduct} />
        )}

        {/* Video Modal */}
        <VideoModal
          isOpen={open}
          onClose={handleClose}
          videoUrl={activeVideoUrl}
        />

    </main>
  );
}

