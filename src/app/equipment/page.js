import Link from "next/link";

export default function EquipmentPage() {
  const cards = [
    {
      title: "Patient Monitor and Life Support",
      img: "/patient_monitor.png",
    },
    {
      title: "Surgical Products",
      img: "/surgical_prod.png",
    },
    {
      title: "Ultrasound",
      img: "/ultrasound.png",
    },
    {
      title: "Medtronic Diabetes",
      img: "/medtronic.png",
    },
  ];

  return (
    <main className="w-full min-w-0 font-sans">

      {/* ==========================================
          HERO SECTION
      ========================================== */}

      <section
        className="
          relative w-full
          flex flex-col items-center justify-center
          min-h-[420px] sm:min-h-[480px]
          lg:min-h-[594px]
          bg-cover bg-center bg-no-repeat
          px-4 sm:px-6 lg:px-8
          py-12 md:py-16
          text-center
        "
        style={{
          backgroundImage: "url('/equipment_hero.png')",
        }}
      >
        {/* Dark Overlay */}
        <div
          className="
            absolute inset-0
            bg-black/50 pointer-events-none
          "
          aria-hidden="true"
        />

        {/* Hero Content */}
        <div className="relative z-10 w-full min-w-0 max-w-3xl">

          <h1
            className="
              font-bold leading-tight
              text-3xl sm:text-4xl
              md:text-5xl lg:text-6xl
            "
          >
            <span className="text-blue-500">
              Medical Equipment
            </span>
          </h1>

          <p
            className="
              mt-4 md:mt-6
              text-white font-normal
              text-sm sm:text-base
              md:text-lg lg:text-xl
              leading-relaxed
            "
          >
            Empowering healthcare professionals with cutting-edge
            diagnostic and life-support equipment. We bring the
            world’s most advanced medical innovations to hospitals
            and clinics across Indonesia.
          </p>

        </div>
      </section>

      {/* ==========================================
          MEDICAL EQUIPMENT SECTION
      ========================================== */}

      <section
        className="
          w-full bg-white
          py-12 md:py-16 lg:py-20
          px-4 sm:px-6 lg:px-8
        "
      >
        <div className="max-w-6xl mx-auto">

          {/* Section Title */}
          <h2
            className="
              text-black font-semibold
              text-2xl sm:text-3xl md:text-4xl
              leading-tight text-center
            "
          >
            Excellence in Medical
            <br className="hidden sm:block" />{" "}
            Engineering.
          </h2>

          {/* Section Subtitle */}
          <p
            className="
              text-black/80 text-center
              text-sm sm:text-base md:text-lg
              leading-relaxed
              max-w-2xl mx-auto
              mt-4 md:mt-6
            "
          >
            Explore our portfolio of world-class brands known
            for their accuracy, durability, and innovation
            in the medical field.
          </p>

          {/* Responsive Equipment Card Grid */}
          <div
            className="
              grid grid-cols-1 md:grid-cols-2
              gap-5 md:gap-6 xl:gap-10
              mt-8 md:mt-12
              max-w-5xl mx-auto
              items-stretch
            "
          >
            {cards.map((item) => (
              <Link
                key={item.title}
                href="/products"
                className="
                  group block
                  w-full min-w-0
                  rounded-2xl
                  focus-visible:outline-2
                  focus-visible:outline-blue-600
                  focus-visible:outline-offset-4
                "
              >
                <div
                  className="
                    relative overflow-hidden
                    rounded-2xl shadow-lg
                    w-full h-full
                    min-h-[220px]
                    sm:min-h-[250px]
                    lg:min-h-[280px]
                    bg-cover bg-center bg-no-repeat
                    flex items-center justify-center
                    px-4 sm:px-6 py-8
                    transition-shadow duration-200
                    group-hover:shadow-xl
                  "
                  style={{
                    backgroundImage: `url('${item.img}')`,
                  }}
                >
                  {/* Dark Overlay */}
                  <div
                    className="
                      absolute inset-0
                      bg-black/40
                      pointer-events-none
                      group-hover:bg-black/50
                      transition-colors duration-200
                    "
                    aria-hidden="true"
                  />

                  {/* Card Content */}
                  <div
                    className="
                      relative z-10
                      flex flex-col items-center
                      gap-3 md:gap-4
                      w-full min-w-0
                      text-center
                    "
                  >
                    {/* Equipment Category */}
                    <h3
                      className="
                        text-white font-semibold
                        text-xl sm:text-2xl
                        leading-snug
                        max-w-sm
                      "
                    >
                      {item.title}
                    </h3>

                    {/* View Catalog */}
                    <span
                      className="
                        inline-flex items-center justify-center
                        min-h-11
                        w-full max-w-[180px]
                        sm:w-auto
                        rounded-full
                        border-2 border-white
                        px-5 sm:px-6 py-2
                        text-sm text-white font-medium
                        group-hover:bg-white
                        group-hover:text-black
                        transition-colors duration-200
                      "
                    >
                      View Catalog
                    </span>

                  </div>
                </div>
              </Link>
            ))}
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
          Ready to upgrade your
          <br className="hidden sm:block" />{" "}
          clinical technology?
        </h2>

        {/* Consultation Button */}
        <Link
          href="/contacts"
          className="
            inline-flex items-center justify-center
            w-full max-w-sm sm:w-auto
            min-h-12
            mt-6 md:mt-8
            bg-[#FFC526] hover:bg-[#F0B515]
            text-gray-900
            text-sm sm:text-base
            font-medium
            px-6 py-3
            rounded-full
            transition-colors duration-200
          "
        >
          Consult with Our Specialist
        </Link>

      </section>

    </main>
  );
}