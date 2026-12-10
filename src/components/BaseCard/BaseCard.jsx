
export default function BaseCard({
  imageSrc,
  title,
  description,
  href,
  badge,
  meta,
  ctaLabel = "See details",
}) {
  const badgeStylesByType = {
    equipment: "bg-blue-50 text-blue-700",
    consumables: "bg-blue-50 text-blue-700",
    license_holding: "bg-gray-100 text-gray-700",
    "Medical Equipment": "bg-blue-50 text-blue-700",
    "Medical Consumables": "bg-blue-50 text-blue-700",
    Seminar: "bg-amber-100 text-amber-800",
    Workshop: "bg-amber-100 text-amber-800",
    Career: "bg-yellow-100 text-yellow-800",
  };

  const badgeLabels = {
    equipment: "Equipment",
    consumables: "Consumables",
    license_holding: "License Holding",
  };

  const displayBadge = badgeLabels[badge] ?? badge;

  const badgeStyles =
    badgeStylesByType[badge] ??
    "bg-gray-100 text-gray-700";

  const coverImageBadges = [
    "Seminar",
    "Workshop",
    "Career",
  ];

  const imageFitClass = coverImageBadges.includes(badge)
    ? "object-cover"
    : "object-contain";

  return (
    <article
      className="
        w-[360px] max-w-full
        min-h-[480px]
        rounded-2xl
        border border-gray-200
        bg-white shadow-sm
        overflow-hidden
        flex flex-col
        transition-shadow duration-200
        hover:shadow-md
      "
    >

      {/* Product Image */}
      <div className="h-[320px] w-full shrink-0 bg-white p-4">
      <div className="flex h-full w-full items-center justify-center">
        <img
          src={imageSrc}
          alt={title}
          className="h-full w-[90%] object-contain object-center rounded-md"
        />
      </div>
    </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col p-5 pt-3">

        {/* BADGE + META */}
        <div className="flex items-center gap-3 text-xs">
          {badge && (
            <span
              className={`
                inline-flex items-center
                rounded-full px-3 py-1
                font-medium
                ${badgeStyles}
              `}
            >
              {displayBadge}
            </span>
          )}

          {meta && (
            <span className="inline-flex items-center gap-1 text-blue-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>{meta}</span>
            </span>
          )}
        </div>

        {/* TITLE */}
        <h3
          className="
            mt-4
            text-xl font-semibold
            text-gray-900
            leading-snug
            break-words
            line-clamp-2
          "
        >
          {title}
        </h3>

        {/* DESCRIPTION */}
        {description && (
          <p
            className="
              mt-3
              text-sm text-gray-600
              leading-6
              break-words
              line-clamp-3
            "
          >
            {description}
          </p>
        )}

        {/* CTA */}
        <div className="mt-auto pt-6">
          <a
            href={href}
            className="
              inline-flex h-12 w-full
              items-center justify-center
              rounded-xl
              bg-[#2867AD]
              px-4
              text-base font-semibold
              text-white
              transition-all duration-200
              hover:bg-[#1E5797]
              active:scale-[0.98]
            "
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </article>
  );
}
