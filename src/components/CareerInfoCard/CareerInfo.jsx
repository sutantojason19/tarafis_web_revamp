"use client";

import Link from "next/link";
import Button from "@/components/UI/Button";

export default function CareerInfoCard({
  title,
  location,
  jobType,
  department,
  experience,
  education,
  ctaLabel = "Apply Now",
  ctaHref = "/contacts",
}) {
  return (
    <aside className="w-[300px] h-[auto] rounded-[28px] bg-[#2867AD] px-7 py-7 text-white shadow-lg flex flex-col">

      <div className="text-[22px] font-extrabold leading-snug tracking-tight line-clamp-2">{title}</div>
      
      {/* Info rows */}
      <div className="mt-5 space-y-3 text-[14px] text-white/90">
        <InfoRow icon={<LocationIcon />} label={location} />
        <InfoRow icon={<ClockIcon />} label={jobType} />
        <InfoRow icon={<DepartmentIcon />} label={department} />
        <InfoRow icon={<ExperienceIcon />} label={experience} />
        <InfoRow icon={<EducationIcon />} label={education} />
      </div>

      {/* CTA pinned to bottom */}
      <div className="mt-auto pt-5">
        <Link href={ctaHref} className="block">
          <Button
            variant="yellow"
            className="w-full rounded-full py-3 text-base font-semibold"
          >
            {ctaLabel}
          </Button>
        </Link>
      </div>
    </aside>
  );
}

function InfoRow({ icon, label }) {
  return (
    <div className="flex items-center gap-3">
      <span className="inline-flex h-6 w-6 items-center justify-center text-white">
        {icon}
      </span>
      <span className="leading-snug">{label}</span>
    </div>
  );
}

/** ICONS (all white via currentColor) **/

// Location pin
function LocationIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s7-4.35 7-10a7 7 0 10-14 0c0 5.65 7 10 7 10z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 11.5a2 2 0 100-4 2 2 0 000 4z" />
    </svg>
  );
}

// Job type = clock
function ClockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

// Department = briefcase
function DepartmentIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6V5a2 2 0 012-2h0a2 2 0 012 2v1" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 10h16v9a2 2 0 01-2 2H6a2 2 0 01-2-2v-9z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 10l2-3h12l2 3" />
    </svg>
  );
}

// Experience = trending up / growth
function ExperienceIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 7h7v7" />
    </svg>
  );
}

// Education = graduation cap
function EducationIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 11v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5" />
    </svg>
  );
}
