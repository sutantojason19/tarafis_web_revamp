// import Image from "next/image";
// import Link from "next/link";

// export default function Footer() {
//   return (
//     <footer className="bg-black text-zinc-300">
//       <div className="mx-auto max-w-7xl px-8 pt-14 pb-10">
//         {/* Top section */}
//         <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
//           {/* Logo + description */}
//           <div className="max-w-sm space-y-4">
//             <Image
//               src="/tarafis_logo.png"
//               alt="Tarafis logo"
//               width={140}
//               height={40}
//               priority
//             />
//             <p className="text-sm leading-relaxed text-zinc-400">
//               Dedicated to advancing healthcare standards across Indonesia by
//               providing high-quality medical equipment and reliable distribution
//               services since 2014.
//             </p>
//           </div>

//           {/* Company */}
//           <div className="space-y-4">
//             <h3 className="text-sm font-semibold text-white">Company</h3>
//             <ul className="space-y-2 text-sm text-zinc-400">
//               <li>
//                 <Link href="/about" className="hover:text-white">
//                   About Us
//                 </Link>
//               </li>
//               <li>
//                 <Link href="/products" className="hover:text-white">
//                   Our Products
//                 </Link>
//               </li>
//               <li>
//                 <Link href="/events" className="hover:text-white">
//                   Events
//                 </Link>
//               </li>
//               <li>
//                 <Link href="/careers" className="hover:text-white">
//                   Career
//                 </Link>
//               </li>
//               <li>
//                 <Link href="/contact" className="hover:text-white">
//                   Contact Us
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Solutions */}
//           <div className="space-y-4">
//             <h3 className="text-sm font-semibold text-white">Solutions</h3>
//             <ul className="space-y-2 text-sm text-zinc-400">
//               <Link href="/equipment" className="hover:text-white">
//                 <li>Medical Equipment</li>
//               </Link>
//               <Link href="/consumables" className="hover:text-white">
//                 <li>Medical Consumables</li>
//               </Link>
//               <Link href="/license" className="hover:text-white">
//                 <li>License Holding Services</li>
//               </Link>
//             </ul>
//           </div>

//           {/* Get In Touch */}
//           <div className="space-y-4 max-w-xs">
//             <h3 className="text-sm font-semibold text-white">Get In Touch</h3>
//             <ul className="space-y-3 text-sm text-zinc-400">
//               <li className="flex items-start gap-2">
//                 <span className="mt-0.5 text-base">📍</span>
//                 <span>
//                   PT. Tarafis Anugerah Medika Gading Bukit Indah Blok SB/9
//                   Kelapa Gading, Jakarta 14240 - Indonesia
//                 </span>
//               </li>
//               <li className="flex items-center gap-2">
//                 <span className="text-base">📞</span>
//                 <span>+62 21 29078837</span>
//               </li>
//               <li className="flex items-center gap-2">
//                 <span className="text-base">✉️</span>
//                 <span>info@tarafis.com</span>
//               </li>
//             </ul>
//           </div>
//         </div>

//         {/* Divider + bottom text */}
//         <div className="mt-10 border-t border-zinc-800 pt-6 text-center text-xs text-zinc-500">
//           © 2016 Tarafis. All rights reserved.
//         </div>
//       </div>
//     </footer>
//   );
// }

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-zinc-300">
      <div
        className="
          w-full max-w-7xl mx-auto
          px-4 sm:px-6 lg:px-8
          pt-10 md:pt-12 xl:pt-14
          pb-6 md:pb-10
        "
      >
        {/* Responsive footer grid */}
        <div
          className="
            grid
            grid-cols-1
            min-[360px]:grid-cols-2
            xl:grid-cols-[1.5fr_1fr_1fr_1.3fr]
            gap-x-5 sm:gap-x-10 xl:gap-x-8
            gap-y-8 md:gap-y-10
            items-start
          "
        >
          {/* Logo + description */}
          <div
            className="
              min-w-0
              col-span-1
              min-[360px]:col-span-2
              sm:col-span-1
              space-y-4
            "
          >
            <Image
              src="/tarafis_logo.png"
              alt="Tarafis logo"
              width={140}
              height={40}
              className="w-[120px] md:w-[140px] h-auto"
            />

            <p
              className="
                max-w-sm
                text-sm leading-relaxed
                text-zinc-400
                break-words
              "
            >
              Dedicated to advancing healthcare standards
              across Indonesia by providing high-quality
              medical equipment and reliable distribution
              services since 2014.
            </p>
          </div>

          {/* Company */}
          <div className="min-w-0 space-y-4">
            <h3 className="text-sm font-semibold text-white">
              Company
            </h3>

            <ul className="space-y-3 text-sm text-zinc-400">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/products"
                  className="hover:text-white transition-colors"
                >
                  Our Products
                </Link>
              </li>

              <li>
                <Link
                  href="/events"
                  className="hover:text-white transition-colors"
                >
                  Events
                </Link>
              </li>

              <li>
                <Link
                  href="/careers"
                  className="hover:text-white transition-colors"
                >
                  Career
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="min-w-0 space-y-4">
            <h3 className="text-sm font-semibold text-white">
              Solutions
            </h3>

            <ul className="space-y-3 text-sm text-zinc-400 break-words">
              <li>
                <Link
                  href="/equipment"
                  className="hover:text-white transition-colors"
                >
                  Medical Equipment
                </Link>
              </li>

              <li>
                <Link
                  href="/consumables"
                  className="hover:text-white transition-colors"
                >
                  Medical Consumables
                </Link>
              </li>

              <li>
                <Link
                  href="/license"
                  className="hover:text-white transition-colors"
                >
                  License Holding Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Get In Touch */}
          <div
            className="
              min-w-0
              col-span-1
              min-[360px]:col-span-2
              sm:col-span-1
              space-y-4
            "
          >
            <h3 className="text-sm font-semibold text-white">
              Get In Touch
            </h3>

            <ul className="space-y-3 text-sm text-zinc-400">
              {/* Address */}
              <li className="flex items-start gap-3">
                <span
                  className="shrink-0 text-base"
                  aria-hidden="true"
                >
                  📍
                </span>

                <span className="min-w-0 break-words leading-relaxed">
                  PT. Tarafis Anugerah Medika
                  <br />
                  Gading Bukit Indah Blok SB/9
                  <br />
                  Kelapa Gading, Jakarta 14240
                  <br />
                  Indonesia
                </span>
              </li>

              {/* Phone */}
              <li className="flex items-start gap-3">
                <span
                  className="shrink-0 text-base"
                  aria-hidden="true"
                >
                  📞
                </span>

                <a
                  href="tel:+622129078837"
                  className="
                    min-w-0 break-words
                    hover:text-white transition-colors
                  "
                >
                  +62 21 29078837
                </a>
              </li>

              {/* Email */}
              <li className="flex items-start gap-3">
                <span
                  className="shrink-0 text-base"
                  aria-hidden="true"
                >
                  ✉️
                </span>

                <a
                  href="mailto:info@tarafis.com"
                  className="
                    min-w-0 break-all
                    hover:text-white transition-colors
                  "
                >
                  info@tarafis.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider + copyright */}
        <div
          className="
            mt-8 md:mt-10
            border-t border-zinc-800
            pt-6
            text-center text-xs
            text-zinc-400
          "
        >
          © 2016 Tarafis. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
