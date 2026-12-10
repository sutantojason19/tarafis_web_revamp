import Image from "next/image";
import Button from "@/components/UI/Button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full min-w-0 font-sans">

      {/* ==========================================
          HERO SECTION
      ========================================== */}

      <section
        className="
          w-full
          flex flex-col items-center justify-center
          min-h-[calc(100svh-4rem)]
          bg-zinc-50 bg-cover bg-center bg-no-repeat
          px-4 sm:px-6 lg:px-8
          py-12 md:py-16 lg:py-20
          gap-6 md:gap-8 lg:gap-10
          text-center
        "
        style={{
          backgroundImage: `url('/hero-home.png')`,
        }}
      >
        {/* Hero Title */}
        <h1
          className="
            text-white font-bold
            text-3xl sm:text-4xl
            leading-tight
            max-w-5xl
          "
        >
          Premium Medical Supplies, Delivered.
        </h1>

        {/* Hero Subtitle */}
        <p
          className="
            text-white
            text-sm sm:text-base md:text-lg
            leading-relaxed
            max-w-3xl
          "
        >
          Trusted distributor of high-quality medical equipment
          and consumables across Indonesia.
        </p>

        <Button>Explore Our</Button>

        {/* Responsive Hero Card Container */}
        <div
          className="
            grid
            grid-cols-1 sm:grid-cols-3
            w-full max-w-[680px]
            gap-4 md:gap-6 lg:gap-10
          "
        >
          {/* Card 1 */}
          <Link
            href="/consumables"
            className="block w-full min-w-0"
          >
            <div
              className="
                flex flex-col items-center justify-center
                bg-white rounded-[20px] shadow-lg
                w-full
                min-h-[120px] sm:min-h-[154px]
                px-4 sm:px-6 py-4
                transition-transform duration-200
                hover:-translate-y-1
              "
            >
              <Image
                src="/consum_icon_2.png"
                width={60}
                height={60}
                alt="Consumables icon"
                className="
                  mb-2
                  w-[45px] md:w-[60px]
                  h-auto
                "
              />

              <span className="text-black text-sm font-medium text-center">
                Medical Consumables
              </span>
            </div>
          </Link>

          {/* Card 2 */}
          <Link
            href="/equipment"
            className="block w-full min-w-0"
          >
            <div
              className="
                flex flex-col items-center justify-center
                bg-white rounded-[20px] shadow-lg
                w-full
                min-h-[120px] sm:min-h-[154px]
                px-4 sm:px-6 py-4
                transition-transform duration-200
                hover:-translate-y-1
              "
            >
              <Image
                src="/medical_equipment.png"
                width={60}
                height={60}
                alt="Medical equipment icon"
                className="
                  mb-2
                  w-[45px] md:w-[60px]
                  h-auto
                "
              />

              <span className="text-black text-sm font-medium text-center">
                Medical Equipment
              </span>
            </div>
          </Link>

          {/* Card 3 */}
          <Link
            href="/license"
            className="block w-full min-w-0"
          >
            <div
              className="
                flex flex-col items-center justify-center
                bg-white rounded-[20px] shadow-lg
                w-full
                min-h-[120px] sm:min-h-[154px]
                px-4 sm:px-6 py-4
                transition-transform duration-200
                hover:-translate-y-1
              "
            >
              <Image
                src="/license_holding.png"
                width={60}
                height={60}
                alt="License Holding icon"
                className="
                  mb-2
                  w-[45px] md:w-[60px]
                  h-auto
                "
              />

              <span className="text-black text-sm font-medium text-center">
                License Holding
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ==========================================
          COMPANY OVERVIEW SECTION
      ========================================== */}

      <section
        className="
          bg-white w-full
          py-12 md:py-16 lg:py-20
          px-4 sm:px-6 lg:px-8
        "
      >
        <div className="max-w-7xl mx-auto">

          {/* Section Title */}
          <h2
            className="
              text-black font-bold text-center
              text-2xl md:text-3xl
            "
          >
            Company Overview
          </h2>

          {/* Subtitle */}
          <p
            className="
              text-black text-center
              text-sm sm:text-base
              leading-relaxed
              max-w-2xl mx-auto mt-4
            "
          >
            Dedicated to supporting medical professionals with
            reliable supplies and seamless distribution, ensuring
            that quality care is accessible to every patient.
          </p>

          {/* Responsive Card Container */}
          <div
            className="
              grid
              grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
              gap-5 md:gap-6 xl:gap-10
              mt-8 md:mt-12
              items-stretch
            "
          >
            {/* Card 1 */}
            <Link
              href="/about"
              className="block w-full min-w-0"
            >
              <div
                className="
                  flex flex-col items-center justify-center
                  rounded-[20px] shadow-lg
                  w-full h-full
                  min-h-[280px] md:min-h-[315px]
                  px-5 md:px-6 py-6
                  bg-cover bg-center
                  gap-4 md:gap-5
                  text-center
                "
                style={{
                  backgroundImage: `url('/about_us.png')`,
                }}
              >
                <h3 className="text-white font-bold text-2xl xl:text-3xl">
                  About Us
                </h3>

                <p className="text-white text-sm leading-relaxed">
                  Discover how PT Tarafis Anugerah Medika
                  has been serving the Indonesian healthcare
                  industry since 2014 with integrity and excellence.
                </p>

                <span
                  className="
                    inline-flex items-center justify-center
                    rounded-full border border-white
                    px-6 py-2 text-sm text-white
                    font-medium
                    hover:bg-white hover:text-black
                    transition-colors
                  "
                >
                  Learn More
                </span>
              </div>
            </Link>

            {/* Card 2 */}
            <Link
              href="/equipment"
              className="block w-full min-w-0"
            >
              <div
                className="
                  flex flex-col items-center justify-center
                  rounded-[20px] shadow-lg
                  w-full h-full
                  min-h-[280px] md:min-h-[315px]
                  px-5 md:px-6 py-6
                  bg-cover bg-center
                  gap-4 md:gap-5
                  text-center
                "
                style={{
                  backgroundImage: `url('/overview_2.png')`,
                }}
              >
                <h3 className="text-white font-bold text-2xl xl:text-3xl">
                  Excellence in Supply
                </h3>

                <p className="text-white text-sm leading-relaxed">
                  Explore our comprehensive range of high-quality
                  medical equipment and consumables, fully
                  certified for clinical safety.
                </p>

                <span
                  className="
                    inline-flex items-center justify-center
                    rounded-full border border-white
                    px-6 py-2 text-sm text-white
                    font-medium
                    hover:bg-white hover:text-black
                    transition-colors
                  "
                >
                  View Catalog
                </span>
              </div>
            </Link>

            {/* Card 3 */}
            <Link
              href="/contacts"
              className="
                block w-full min-w-0
                sm:col-span-2 sm:max-w-[380px]
                sm:justify-self-center
                lg:col-span-1 lg:max-w-none
              "
            >
              <div
                className="
                  flex flex-col items-center justify-center
                  rounded-[20px] shadow-lg
                  w-full h-full
                  min-h-[280px] md:min-h-[315px]
                  px-5 md:px-6 py-6
                  bg-cover bg-center
                  gap-4 md:gap-5
                  text-center
                "
                style={{
                  backgroundImage: `url('/overview_3.png')`,
                }}
              >
                <h3 className="text-white font-bold text-2xl xl:text-3xl">
                  Get in Touch
                </h3>

                <p className="text-white text-sm leading-relaxed">
                  Ready to partner with us? Our team is here
                  to provide the support and quotations you
                  need for your facility.
                </p>

                <span
                  className="
                    inline-flex items-center justify-center
                    rounded-full border border-white
                    px-6 py-2 text-sm text-white
                    font-medium
                    hover:bg-white hover:text-black
                    transition-colors
                  "
                >
                  Contact Us
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ==========================================
          GROW WITH US SECTION
      ========================================== */}

      <section
        className="
          w-full
          py-12 md:py-16 lg:py-20
          px-4 sm:px-6 lg:px-8
          bg-center bg-cover bg-no-repeat
          text-center
        "
        style={{
          backgroundImage: `url('/bg_2.png')`,
        }}
      >
        <div className="max-w-7xl mx-auto">

          {/* Title */}
          <h2
            className="
              text-white font-bold
              text-2xl md:text-3xl
            "
          >
            Grow With Us
          </h2>

          {/* Subtitle */}
          <p
            className="
              text-white
              text-sm sm:text-base
              leading-relaxed
              max-w-3xl mx-auto mt-4
            "
          >
            Join a team that is passionate about advancing
            healthcare standards across Indonesia. We are
            always looking for dedicated professionals to
            help us deliver excellence.
          </p>

          {/* Responsive Cards */}
          <div
            className="
              grid
              grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
              gap-5 md:gap-6 lg:gap-8
              mt-8 md:mt-10
              items-stretch
            "
          >
            {/* Card 1 */}
            <div
              className="
                flex flex-col items-center justify-start
                rounded-2xl shadow-lg
                w-full min-w-0
                min-h-[220px] lg:min-h-[315px]
                px-5 md:px-6 py-6 md:py-8
                gap-4
              "
            >
              <Image
                src="/grow_1.png"
                width={70}
                height={70}
                alt="Impact"
                className="w-[55px] md:w-[70px] h-auto"
              />

              <h3 className="text-white font-bold text-lg">
                Meaningful Impact
              </h3>

              <p className="text-white text-sm leading-relaxed">
                Be part of a mission that provides essential
                medical technology to those who need it most,
                improving patient outcomes every day.
              </p>
            </div>

            {/* Card 2 */}
            <div
              className="
                flex flex-col items-center justify-start
                rounded-2xl shadow-lg
                w-full min-w-0
                min-h-[220px] lg:min-h-[315px]
                px-5 md:px-6 py-6 md:py-8
                gap-4
              "
            >
              <Image
                src="/grow_3.png"
                width={70}
                height={70}
                alt="Culture"
                className="w-[55px] md:w-[70px] h-auto"
              />

              <h3 className="text-white font-bold text-lg">
                Collaborative Culture
              </h3>

              <p className="text-white text-sm leading-relaxed">
                Work in an environment that values integrity,
                teamwork, and continuous learning to help you
                reach your full professional potential.
              </p>
            </div>

            {/* Card 3 */}
            <div
              className="
                flex flex-col items-center justify-start
                rounded-2xl shadow-lg
                w-full min-w-0
                min-h-[220px] lg:min-h-[315px]
                px-5 md:px-6 py-6 md:py-8
                gap-4
                sm:col-span-2 sm:max-w-[380px]
                sm:justify-self-center
                lg:col-span-1 lg:max-w-none
              "
            >
              <Image
                src="/grow_2.png"
                width={70}
                height={70}
                alt="Career"
                className="w-[55px] md:w-[70px] h-auto"
              />

              <h3 className="text-white font-bold text-lg">
                Career Development
              </h3>

              <p className="text-white text-sm leading-relaxed">
                We invest in our people. Build your expertise
                in the medical distribution industry through
                hands-on experience and professional growth.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
