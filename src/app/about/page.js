import Image from "next/image";
import Link from "next/link";

import { BlueDocIcon } from "@/components/icons/BlueDocIcon";
import { BlueEyeIcon } from "@/components/icons/BlueEyeIcon";
import { WhiteBulbIcon } from "@/components/icons/WhiteBulbIcon";
import { WhiteClockIcon } from "@/components/icons/WhiteClockIcon";
import { WhiteShieldIcon } from "@/components/icons/WhiteShieldIcon";
import { WhiteBillIcon } from "@/components/icons/WhiteBillIcon";

export default function AboutPage() {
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
          backgroundImage: "url('/hero-about.png')",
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
            Bridging Innovation
          </span>

          <span className="block text-white">
            to Healthcare Excellence.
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
          PT Tarafis Anugerah Medika is a premier medical
          equipment distributor in Indonesia, dedicated
          to providing reliable healthcare solutions
          since 2014.
        </p>
      </section>

      {/* ==========================================
          ABOUT / VISION & MISSION SECTION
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
            items-center
            gap-8 md:gap-10 xl:gap-12
          "
        >
          {/* Company Image */}
          <div
            className="
              w-full min-w-0
              max-w-[580px]
              mx-auto
            "
          >
            <Image
              src="/about_2.png"
              width={580}
              height={484}
              sizes="
                (max-width: 639px) 100vw,
                (max-width: 1023px) 580px,
                50vw
              "
              alt="Tarafis medical technology"
              className="
                w-full h-auto
                rounded-2xl
                object-cover shadow-md
              "
            />
          </div>

          {/* Text Block */}
          <div
            className="
              w-full min-w-0
              flex flex-col
              gap-4 md:gap-6
            "
          >
            {/* Heading */}
            <h2
              className="
                text-black font-extrabold
                text-3xl sm:text-4xl
                xl:text-5xl
                leading-tight
              "
              style={{
                textShadow:
                  "0px 4px 0px rgba(0,0,0,0.12)",
              }}
            >
              <span className="block">
                Driven by Quality,
              </span>

              <span className="block">
                Guided by Integrity.
              </span>
            </h2>

            {/* Company Description */}
            <p
              className="
                text-sm sm:text-base
                text-gray-700
                leading-relaxed
                max-w-xl
              "
            >
              Founded on a commitment to improve Indonesia’s
              healthcare infrastructure, Tarafis has grown
              into a trusted partner for hospitals and
              clinics nationwide. We specialize in sourcing
              advanced medical technologies and essential
              consumables that meet the highest regulatory
              standards.
            </p>

            {/* Vision / Mission Cards */}
            <div
              className="
                grid grid-cols-1 sm:grid-cols-2
                gap-6 md:gap-8
                mt-2 md:mt-4
              "
            >
              {/* Vision */}
              <div
                className="
                  min-w-0
                  flex flex-col items-start
                  gap-3
                "
              >
                <div className="shrink-0">
                  <BlueEyeIcon />
                </div>

                <h3
                  className="
                    text-black font-bold
                    text-xl md:text-2xl
                  "
                >
                  Vision
                </h3>

                <p
                  className="
                    text-sm text-gray-700
                    leading-relaxed
                  "
                >
                  By 2020 to become the respectable
                  distributor preferred by health care
                  service providers all across Indonesia.
                </p>
              </div>

              {/* Mission */}
              <div
                className="
                  min-w-0
                  flex flex-col items-start
                  gap-3
                "
              >
                <div className="shrink-0">
                  <BlueDocIcon />
                </div>

                <h3
                  className="
                    text-black font-bold
                    text-xl md:text-2xl
                  "
                >
                  Mission
                </h3>

                <p
                  className="
                    text-sm text-gray-700
                    leading-relaxed
                  "
                >
                  To innovate and deliver high quality
                  products to our customers in a compliant
                  way while providing optimal services for
                  our customers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          CORE VALUES SECTION
      ========================================== */}

      <section
        className="
          relative w-full
          bg-cover bg-center bg-no-repeat
        "
        style={{
          backgroundImage: "url('/about_bg_3.jpg')",
        }}
      >
        {/* Background Overlay */}
        <div
          className="absolute inset-0 bg-black/50"
          aria-hidden="true"
        />

        {/* Section Content */}
        <div
          className="
            relative z-10
            py-12 md:py-16 lg:py-20
            px-4 sm:px-6 lg:px-8
          "
        >
          <div
            className="
              max-w-6xl mx-auto
              flex flex-col items-center
              gap-8 md:gap-10
            "
          >
            {/* Top Label and Heading */}
            <div
              className="
                flex flex-col items-center
                gap-4 text-center
              "
            >
              <span
                className="
                  inline-flex items-center justify-center
                  bg-white/20
                  px-6 py-2
                  rounded-full
                  text-sm font-medium text-white
                "
              >
                Our Core Values
              </span>

              <h2
                className="
                  text-2xl sm:text-3xl md:text-4xl
                  text-white font-semibold
                  leading-tight
                "
              >
                The Principles That Guide Us
              </h2>
            </div>

            {/* Responsive Core Values Grid */}
            <div
              className="
                grid w-full
                grid-cols-1
                sm:grid-cols-2
                xl:grid-cols-4
                gap-8 md:gap-10 xl:gap-8
              "
            >
              {/* Integrity */}
              <div
                className="
                  min-w-0
                  flex flex-col
                  items-center sm:items-start
                  text-center sm:text-left
                  gap-3
                "
              >
                <div className="shrink-0">
                  <WhiteShieldIcon />
                </div>

                <h3 className="text-lg text-white font-semibold">
                  Integrity
                </h3>

                <p className="text-sm leading-relaxed text-white/80">
                  We uphold the highest ethical standards
                  in every transaction and partnership.
                  Integrity is the foundation of trust in
                  the healthcare industry.
                </p>
              </div>

              {/* Quality Excellence */}
              <div
                className="
                  min-w-0
                  flex flex-col
                  items-center sm:items-start
                  text-center sm:text-left
                  gap-3
                "
              >
                <div className="shrink-0">
                  <WhiteBillIcon />
                </div>

                <h3 className="text-lg text-white font-semibold">
                  Quality Excellence
                </h3>

                <p className="text-sm leading-relaxed text-white/80">
                  We never compromise on safety. Every
                  product we distribute undergoes rigorous
                  selection to ensure it meets national
                  and international clinical standards.
                </p>
              </div>

              {/* Innovation */}
              <div
                className="
                  min-w-0
                  flex flex-col
                  items-center sm:items-start
                  text-center sm:text-left
                  gap-3
                "
              >
                <div className="shrink-0">
                  <WhiteBulbIcon />
                </div>

                <h3 className="text-lg text-white font-semibold">
                  Innovation
                </h3>

                <p className="text-sm leading-relaxed text-white/80">
                  We continuously seek advanced medical
                  technologies and smarter logistics
                  solutions to help Indonesian healthcare
                  facilities stay ahead.
                </p>
              </div>

              {/* Reliability */}
              <div
                className="
                  min-w-0
                  flex flex-col
                  items-center sm:items-start
                  text-center sm:text-left
                  gap-3
                "
              >
                <div className="shrink-0">
                  <WhiteClockIcon />
                </div>

                <h3 className="text-lg text-white font-semibold">
                  Reliability
                </h3>

                <p className="text-sm leading-relaxed text-white/80">
                  From consistent supply availability to
                  responsive after-sales support, we are
                  here when you need us most.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          CALL TO ACTION SECTION
      ========================================== */}

      <section
        className="
          w-full bg-[#2867AD]
          py-12 md:py-16 lg:py-20
          px-4 sm:px-6 lg:px-8
          flex flex-col items-center
          text-center
        "
      >
        <h2
          className="
            text-white font-semibold
            text-2xl sm:text-3xl md:text-4xl
            leading-tight
            max-w-3xl
          "
        >
          Let’s Advance Healthcare
          <br className="hidden md:block" />{" "}
          Together.
        </h2>

        {/* Responsive CTA Buttons */}
        <div
          className="
            flex flex-col sm:flex-row
            items-stretch sm:items-center
            justify-center
            w-full max-w-sm sm:max-w-none
            gap-3 sm:gap-4
            mt-6 md:mt-8
          "
        >
          {/* Catalog Button */}
          <Link
            href="/products"
            className="
              inline-flex items-center justify-center
              w-full sm:w-auto
              min-h-12
              bg-[#FFC526] hover:bg-[#F0B515]
              text-gray-900
              text-sm sm:text-base
              font-medium
              rounded-full
              px-6 py-3
              transition-colors duration-200
            "
          >
            View Our Catalog
          </Link>

          {/* Contact Button */}
          <Link
            href="/contacts"
            className="
              inline-flex items-center justify-center
              w-full sm:w-auto
              min-h-12
              bg-white hover:bg-gray-100
              text-gray-900
              text-sm sm:text-base
              font-medium
              rounded-full
              px-6 py-3
              transition-colors duration-200
            "
          >
            Contact Our Representative
          </Link>
        </div>
      </section>

    </main>
  );
}