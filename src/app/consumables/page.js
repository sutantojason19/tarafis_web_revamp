"use client";

import Link from "next/link";
import { useState } from "react";
import Button from "@/components/UI/Button";
import VideoModal from "@/components/VideoModal/VideoModal";

export default function ConsumablesPage() {
  const [open, setOpen] = useState(false);
  const [activeVideoUrl, setActiveVideoUrl] = useState(null);

  const cards = [
    {
      title: "Dasol",
      img: "/consum_dasol.jpg",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    },
    {
      title: "Anscare",
      img: "/consum_anscare.png",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    },
    {
      title: "Surgical Shoes",
      img: "/consum_shoes.png",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1",
    },
  ];

  const handleOpen = (url) => {
    setActiveVideoUrl(url);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setActiveVideoUrl(null);
  };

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
          backgroundImage: "url('/consumable_bg.jpg')",
        }}
      >
        {/* Background Overlay */}
        <div
          className="absolute inset-0 bg-black/50 pointer-events-none"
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
              Medical Consumables
            </span>
          </h1>

          <p
            className="
              mt-4 md:mt-6
              text-white font-normal
              text-sm sm:text-base
              md:text-lg lg:text-xl
              leading-relaxed
              max-w-3xl mx-auto
            "
          >
            High-quality medical consumables designed to
            maintain the highest safety standards in clinical
            environments. From daily essentials to specialized
            supplies, we ensure your facility stays fully equipped.
          </p>

        </div>
      </section>

      {/* ==========================================
          CONSUMABLE PARTNERS SECTION
      ========================================== */}

      <section
        className="
          w-full bg-white
          py-12 md:py-16 lg:py-20
          px-4 sm:px-6 lg:px-8
        "
      >
        <div className="max-w-7xl mx-auto">

          {/* Section Heading */}
          <h2
            className="
              text-black font-semibold
              text-2xl sm:text-3xl md:text-4xl
              leading-tight text-center
            "
          >
            Our Trusted Consumable
            <br className="hidden sm:block" />{" "}
            Partners.
          </h2>

          {/* Section Description */}
          <p
            className="
              text-black/80 text-center
              text-sm sm:text-base md:text-lg
              leading-relaxed
              max-w-2xl mx-auto
              mt-4 md:mt-6
            "
          >
            We partner with leading manufacturers to provide
            certified and reliable medical disposables that
            clinical professionals trust every day.
          </p>

          {/* Responsive Partner Cards */}
          <div
            className="
              grid grid-cols-1
              sm:grid-cols-2 lg:grid-cols-3
              gap-5 md:gap-6 xl:gap-10
              mt-8 md:mt-12 lg:mt-14
              items-stretch
            "
          >
            {cards.map((item, index) => (
              <div
                key={item.title}
                className={`
                  relative overflow-hidden
                  rounded-2xl shadow-xl
                  w-full min-w-0
                  min-h-[260px]
                  sm:min-h-[280px]
                  lg:min-h-[315px]
                  flex items-center justify-center
                  bg-cover bg-center bg-no-repeat
                  px-4 py-8

                  ${
                    index === cards.length - 1 &&
                    cards.length % 2 !== 0
                      ? `
                        sm:col-span-2
                        sm:max-w-[380px]
                        sm:justify-self-center
                        lg:col-span-1
                        lg:max-w-none
                      `
                      : ""
                  }
                `}
                style={{
                  backgroundImage: `url('${item.img}')`,
                }}
              >
                {/* Background Overlay */}
                <div
                  className="
                    absolute inset-0
                    bg-black/50
                    pointer-events-none z-0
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
                  {/* Partner Name */}
                  <h3
                    className="
                      text-white font-semibold
                      text-xl sm:text-2xl
                      xl:text-3xl
                    "
                  >
                    {item.title}
                  </h3>

                  {/* Card Buttons */}
                  <div
                    className="
                      flex flex-col items-center
                      gap-3
                      w-full max-w-[200px]
                    "
                  >
                    {/* View Catalog */}
                    <Link
                      href="/products"
                      className="
                        inline-flex items-center justify-center
                        w-full min-h-14
                        rounded-full border-2 border-white
                        px-4 sm:px-6 py-4
                        text-white text-sm md:text-base
                        font-medium
                        hover:bg-white hover:text-black
                        transition-colors duration-200
                      "
                    >
                      View Catalog
                    </Link>
                  </div>
                </div>
              </div>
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
          Ensure your supplies
          <br className="hidden sm:block" />{" "}
          never run out
        </h2>

        {/* Bulk Quote Button */}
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
          Request a Bulk Quote
        </Link>

      </section>

      {/* ==========================================
          VIDEO MODAL
          Single modal shared by all partner cards
      ========================================== */}

      <VideoModal
        isOpen={open}
        onClose={handleClose}
        videoUrl={activeVideoUrl}
      />

    </main>
  );
}
