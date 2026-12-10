"use client";

import Image from "next/image";
import { EmailIcon } from "@/components/icons/EmailIcon";
import { LocationIcon } from "@/components/icons/LocationIcon";
import { PhoneIcon } from "@/components/icons/PhoneIcon";
import { ContactSection } from "@/components/ContactSection/ContactSection";

export default function ContactsPage() {
  return (
    <main className="w-full min-w-0 font-sans">

      {/* ==========================================
          HERO SECTION
      ========================================== */}

      <section
        className="
          flex flex-col items-center justify-center
          w-full
          min-h-[420px] sm:min-h-[480px]
          lg:min-h-[594px]
          bg-cover bg-center bg-no-repeat
          px-4 sm:px-6 lg:px-8
          py-12 md:py-16
          text-center
        "
        style={{
          backgroundImage: "url('/contact_hero.png')",
        }}
      >
        <h1
          className="
            font-bold leading-tight
            text-3xl sm:text-4xl
            md:text-5xl lg:text-6xl
            max-w-5xl
          "
        >
          <span className="block text-blue-500">
            We’re Here to Support Your
          </span>

          <span className="block text-white">
            Healthcare Excellence.
          </span>
        </h1>

        <p
          className="
            mt-4 md:mt-6
            text-white font-normal
            text-sm sm:text-base
            md:text-lg lg:text-xl
            leading-relaxed
            max-w-3xl
          "
        >
          Have a question about our products, licenses,
          or need technical support? Reach out to our
          team of experts. We are committed to providing
          you with the best solutions for your facility.
        </p>
      </section>

      {/* ==========================================
          CONTACT INFORMATION & FORM SECTION
      ========================================== */}

      <section
        className="
          w-full bg-white
          py-12 md:py-16 lg:py-20
          px-4 sm:px-6 lg:px-8
        "
      >
        <div
          className="
            max-w-6xl mx-auto
            grid grid-cols-1 lg:grid-cols-2
            items-start
            gap-10 md:gap-12 xl:gap-16
          "
        >

          {/* LEFT COLUMN - Contact Information */}
          <div
            className="
              w-full min-w-0
              flex flex-col
              gap-6 md:gap-8
            "
          >
            {/* Company Name */}
            <h2
              className="
                text-black font-bold
                text-2xl sm:text-3xl
                md:text-4xl xl:text-5xl
                leading-tight
              "
            >
              PT. Tarafis Anugrah Medika
            </h2>

            {/* Address */}
            <div
              className="
                flex items-start
                gap-3 sm:gap-5
                mt-2 md:mt-4
              "
            >
              <div className="shrink-0">
                <LocationIcon
                  className="w-8 h-8 md:w-10 md:h-10"
                />
              </div>

              <div className="flex flex-col min-w-0 gap-1">
                <h3
                  className="
                    text-black font-bold
                    text-lg md:text-xl
                  "
                >
                  Address
                </h3>

                <p
                  className="
                    text-sm sm:text-base
                    text-gray-700
                    leading-relaxed
                    max-w-xs
                  "
                >
                  Gading Bukit Indah Blok SB No. 23,
                  Kelapa Gading
                </p>
              </div>
            </div>

            {/* Phone */}
            <div
              className="
                flex items-start
                gap-3 sm:gap-5
              "
            >
              <div className="shrink-0">
                <PhoneIcon
                  className="w-8 h-8 md:w-10 md:h-10"
                />
              </div>

              <div className="flex flex-col min-w-0 gap-1">
                <h3
                  className="
                    text-black font-bold
                    text-lg md:text-xl
                  "
                >
                  Phone
                </h3>

                <a
                  href="tel:+622129078837"
                  className="
                    text-sm sm:text-base
                    text-gray-700
                    leading-relaxed
                    hover:text-blue-600
                    transition-colors
                  "
                >
                  +62 21 29078837
                </a>
              </div>
            </div>

            {/* Email */}
            <div
              className="
                flex items-start
                gap-3 sm:gap-5
              "
            >
              <div className="shrink-0">
                <EmailIcon
                  className="w-8 h-8 md:w-10 md:h-10"
                />
              </div>

              <div className="flex flex-col min-w-0 gap-1">
                <h3
                  className="
                    text-black font-bold
                    text-lg md:text-xl
                  "
                >
                  Email
                </h3>

                <a
                  href="mailto:info@tarafis.com"
                  className="
                    text-sm sm:text-base
                    text-gray-700
                    leading-relaxed
                    break-all
                    hover:text-blue-600
                    transition-colors
                  "
                >
                  info@tarafis.com
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Contact Form */}
          <div
            className="
              w-full min-w-0
              max-w-2xl
              mx-auto
            "
          >
            <ContactSection />
          </div>

        </div>
      </section>

      {/* ==========================================
          MAP / LOCATION SECTION
      ========================================== */}

      <section
        className="
          w-full bg-white
          pt-0 pb-12 md:pb-16 lg:pb-20
          px-4 sm:px-6 lg:px-8
        "
      >
        <div className="w-full max-w-6xl mx-auto">
          <Image
            src="/tarafis_location_2.png"
            alt="PT Tarafis office location"
            width={1200}
            height={574}
            sizes="
              (max-width: 639px) 100vw,
              (max-width: 1279px) 95vw,
              1152px
            "
            className="
              block w-full h-auto
              object-contain
              rounded-xl md:rounded-2xl
            "
          />
        </div>
      </section>

    </main>
  );
}