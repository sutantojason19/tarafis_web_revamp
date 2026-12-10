"use client";

import Link from "next/link";
import Button from "@/components/UI/Button";

export default function EventInfoCard({ title, dateLabel, categoryLabel, joinHref = "/contacts" }) {
  return (
    <aside className="w-[260px] rounded-2xl bg-[#2867AD] p-5 text-white shadow-lg">
      <h3 className="text-sm font-semibold leading-snug">{title}</h3>

      <div className="mt-4 space-y-2 text-xs text-white/90">
        <div className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{dateLabel}</span>
        </div>

        <div className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M3 11l8.59 8.59a2 2 0 002.82 0L21 13.41a2 2 0 000-2.82L13.41 3a2 2 0 00-1.41-.59H5a2 2 0 00-2 2v7z" />
          </svg>
          <span>{categoryLabel}</span>
        </div>
      </div>

      <div className="mt-5">
        <Link href={joinHref} className="block">
          <Button variant="yellow" className="w-full rounded-full">
            Join Now
          </Button>
        </Link>
      </div>
    </aside>
  );
}
