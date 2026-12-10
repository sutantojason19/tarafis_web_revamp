"use client";

import Image from "next/image";
import Button from "../UI/Button";
import Link from "next/link";

export function CareerCards({
  title,
  location,
  description,
  imageSrc,
  href = "/careerDetails",
}) {
  return (
    <div className="w-[280px] sm:w-[300px] md:w-[320px] flex flex-col overflow-hidden rounded-3xl bg-white shadow-md border border-gray-100">
      {/* Image */}
      {/* Image */}
        <div className="relative w-full h-[220px] p-2">
        <div className="relative w-full h-full overflow-hidden rounded-2xl">
            <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover"
            />
        </div>
        </div>


      {/* Body */}
      <div className="flex flex-col gap-3 px-5 pb-5 pt-4">
        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="text-blue-500 text-base">📍</span>
          <span>{location}</span>
        </div>

        {/* Title */}
        <h3 className="inline-block px-2 py-1 text-[18px] font-semibold text-gray-900 leading-snug">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-700 leading-relaxed line-clamp-3">
          {description}
        </p>

        {/* Button */}
        <div className="mt-3">
          <Link href={href}>
            <Button className="w-full rounded-full bg-[#FFC729] text-gray-900 font-semibold py-3 hover:bg-[#ffb800] transition">
              View Details &amp; Apply
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
