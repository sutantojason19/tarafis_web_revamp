
"use client";

import Link from "next/link";
import Image from "next/image";

// ADDED: React hooks for dynamic API fetching
import { use, useEffect, useState } from "react";

import EventInfoCard from "@/components/EventInfoCard/EventInfoCard";
import { EventCard } from "@/components/EventCard/EventCard";

import EditEventModal from '@/components/EventModals/EditEventModal';
import DeleteEventModal from '@/components/EventModals/DeleteEventModal';

import { Pencil, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

const PLACEHOLDER_IMAGE = "/event_card_1.png";

// ADDED: Parse API response
async function readApiResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.error ||
      data.message ||
      `Request failed (${response.status})`
    );
  }

  return data;
}

// ADDED: Normalize event date
function normalizeDate(value) {
  if (typeof value !== "string") return null;

  const match = value.match(/^\d{4}-\d{2}-\d{2}/);

  return match ? match[0] : null;
}

// ADDED: Format event date for display
function formatEventDate(value) {
  const date = normalizeDate(value);

  if (!date) return "Date TBA";

  const parsedDate = new Date(`${date}T00:00:00Z`);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date TBA";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
}

// ADDED: Capitalize event category
function capitalizeFirst(value) {
  if (!value) return "";

  return value.charAt(0).toUpperCase() + value.slice(1);
}

// ============================================
// RESOLVE EVENT IMAGE FROM AWS S3
// ============================================

async function resolveEventImage(imageKey, signal) {
  if (!imageKey) {
    return PLACEHOLDER_IMAGE;
  }

  // Support full URLs and local images
  if (
    /^https?:\/\//i.test(imageKey) ||
    imageKey.startsWith("/")
  ) {
    return imageKey;
  }

  // Otherwise, resolve the S3 object key
  try {
    const response = await fetch(
      `/api/images?key=${encodeURIComponent(imageKey)}`,
      {
        cache: "no-store",
        signal,
      }
    );

    const data = await readApiResponse(response);

    return data.imageUrl || PLACEHOLDER_IMAGE;

  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }

    console.error("Event image resolution failed:", error);

    return PLACEHOLDER_IMAGE;
  }
}

// ============================================
// MAP DATABASE FIELDS TO EVENT CARD
// ============================================

async function mapEventToCard(event, signal) {
  const imageUrl = await resolveEventImage(
    event.image_url,
    signal
  );

  return {
    ...event,
    title: event.name,
    summary: event.intro_summary || "",
    image: imageUrl,
    type: capitalizeFirst(event.event_category),
    date: formatEventDate(event.event_date),
  };
}

// ============================================
// PICK RELATED EVENTS
// ============================================

// UPDATED: Uses actual database fields

function pickMoreEvents({
  currentSlug,
  currentType,
  items,
  limit = 3,
}) {
  const normalize = (value) =>
    String(value ?? "").trim().toLowerCase();

  // Exclude the currently displayed event
  const others = items.filter(
    (event) => event.slug !== currentSlug
  );

  // Sort by most recent event date
  const sorted = others.sort((a, b) =>
    (normalizeDate(b.event_date) || "").localeCompare(
      normalizeDate(a.event_date) || ""
    )
  );

  // Prefer events with the same category
  const sameType = sorted.filter(
    (event) =>
      normalize(event.event_category) ===
      normalize(currentType)
  );

  // Fall back to other event categories
  const differentType = sorted.filter(
    (event) =>
      normalize(event.event_category) !==
      normalize(currentType)
  );

  return [...sameType, ...differentType].slice(0, limit);
}

// ============================================
// EVENT DETAIL PAGE
// ============================================

export default function EventDetailPage({ params }) {

  // REMOVED:
  // const { slug } = params;

  // UPDATED: Unwrap Next.js async params
  const { slug } = use(params);

  // ADDED: Event state
  const [event, setEvent] = useState(null);
  const [moreEvents, setMoreEvents] = useState([]);

  // ADDED: Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ADDED: Related events loading state
  const [moreEventsLoading, setMoreEventsLoading] =
    useState(true);

  const [moreEventsError, setMoreEventsError] =
    useState("");

  const [manageModal, setManageModal] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const router = useRouter();

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function fetchEvent() {
      try {
        setLoading(true);
        setError("");
        setEvent(null);

        setMoreEvents([]);
        setMoreEventsLoading(true);
        setMoreEventsError("");

        // STEP 1: Fetch event details by slug
        const response = await fetch(
          `/api/events/slug/${encodeURIComponent(slug)}`,
          {
            cache: "no-store",
            signal,
          }
        );

        const data = await readApiResponse(response);

        // STEP 2: Resolve image and map event fields
        const mappedEvent = await mapEventToCard(
          data,
          signal
        );

        if (!signal.aborted) {
          setEvent(mappedEvent);
        }

      } catch (error) {
        if (signal.aborted) return;

        console.error("Fetch event error:", error);
        setError(error.message);
        setMoreEventsLoading(false);

      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchEvent();

    // Cancel outdated requests when slug changes
    return () => controller.abort();

  }, [slug, refreshKey]);

  // ============================================
  // GET MORE EVENTS
  // ============================================

  useEffect(() => {
    if (!event || event.slug !== slug) return;

    const controller = new AbortController();
    const { signal } = controller;

    async function fetchMoreEvents() {
      try {
        setMoreEventsLoading(true);
        setMoreEventsError("");

        // STEP 1: Fetch all events
        const response = await fetch("/api/events", {
          cache: "no-store",
          signal,
        });

        const data = await readApiResponse(response);

        if (!Array.isArray(data)) {
          throw new Error("Invalid events response");
        }

        // STEP 2: Select up to three related events
        const selectedEvents = pickMoreEvents({
          currentSlug: event.slug,
          currentType: event.event_category,
          items: data,
          limit: 3,
        });

        // STEP 3: Resolve images only for selected events
        const mappedEvents = await Promise.all(
          selectedEvents.map((item) =>
            mapEventToCard(item, signal)
          )
        );

        if (!signal.aborted) {
          setMoreEvents(mappedEvents);
        }

      } catch (error) {
        if (signal.aborted) return;

        console.error("Fetch more events error:", error);
        setMoreEventsError(error.message);

      } finally {
        if (!signal.aborted) {
          setMoreEventsLoading(false);
        }
      }
    }

    fetchMoreEvents();

    return () => controller.abort();

  }, [event, slug]);

  // ============================================
  // LOADING STATE
  // ============================================

  if (loading) {
    return (
      <main className="w-full min-w-0 bg-white min-h-[400px]">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-12 md:py-20 text-center">
          <p className="text-gray-500">
            Loading event details...
          </p>
        </div>
      </main>
    );
  }

  // ============================================
  // ERROR / EVENT NOT FOUND
  // ============================================

  if (error || !event) {
    return (
      <main className="w-full min-w-0 bg-white min-h-[400px]">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-12 md:py-20 text-center">

          <h1 className="text-2xl font-bold text-gray-900">
            Unable to display event
          </h1>

          <p className="mt-3 break-words text-gray-500">
            {error || "Event not found."}
          </p>

          <Link
            href="/events"
            className="mt-6 inline-flex items-center justify-center w-full max-w-xs sm:w-auto min-h-[44px] rounded-lg bg-[#2867AD] px-6 py-3 text-white"
          >
            Back to Events
          </Link>

        </div>
      </main>
    );
  }

  // ============================================
  // EVENT DETAILS
  // ============================================

  return (
    <main className="w-full min-w-0 bg-white">

      <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-8 pt-6 md:pt-10 pb-10 md:pb-16">

        {/* ============================================
            BREADCRUMB
            ============================================ */}

        <nav aria-label="Breadcrumb" className="min-w-0 break-words text-xs sm:text-sm leading-relaxed text-gray-500">
          <Link
            href="/home"
            className="text-blue-600 hover:underline"
          >
            Home
          </Link>

          <span className="mx-2">›</span>

          <Link
            href="/events"
            className="text-blue-600 hover:underline"
          >
            Events
          </Link>

          <span className="mx-2">›</span>

          <span aria-current="page" className="text-gray-500 break-words">
            {event.title}
          </span>
        </nav>

        <div
          className="
            mt-6 grid grid-cols-1 gap-3
            sm:grid-cols-2 xl:flex xl:flex-wrap
          "
        >
          <button
            type="button"
            onClick={() => setManageModal('edit')}
            className="
              inline-flex items-center justify-center gap-2.5
              min-h-[52px] min-w-0 xl:min-w-[180px]
              rounded-lg bg-[#2867AD]
              px-6 py-3 text-base font-medium text-white
              cursor-pointer transition-colors duration-200
              hover:bg-[#20558F]
            "
          >
            <Pencil size={20} />
            Edit Event
          </button>

          <button
            type="button"
            onClick={() => setManageModal('delete')}
            className="
              inline-flex items-center justify-center gap-2.5
              min-h-[52px] min-w-0 xl:min-w-[180px]
              rounded-lg border border-red-600
              bg-white px-6 py-3
              text-base font-medium text-red-600
              cursor-pointer transition-colors duration-200
              hover:bg-red-50
            "
          >
            <Trash2 size={20} />
            Delete Event
          </button>
        </div>

        {/* ============================================
            HEADER ROW
            ============================================ */}

        <div className="mt-4 grid grid-cols-1 items-start gap-6 md:gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">

          {/* LEFT: TITLE, IMAGE AND DESCRIPTION */}

          <div className="w-full min-w-0">
            <h1 className="break-words text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 leading-tight">
              {event.title}
            </h1>

            {/* Event Hero Image */}

            <div className="mt-4 md:mt-6 rounded-2xl bg-white p-0 md:p-4">
              <div className="relative w-full overflow-hidden rounded-xl bg-white">
                <div className="relative aspect-[16/9] w-full">

                  <Image
                    src={event.image || PLACEHOLDER_IMAGE}
                    alt={event.title}
                    fill
                    sizes="(max-width: 1023px) 100vw, 720px"
                    className="object-contain"
                    priority
                  />

                </div>
              </div>
            </div>

            {/* ============================================
                EVENT BODY
                ============================================ */}

            <div className="mt-5 md:mt-6 min-w-0 break-words text-sm sm:text-base leading-relaxed text-gray-600">

              {/* Dynamic Introduction Summary */}

              {event.intro_summary && (
                <p className="whitespace-pre-line">
                  {event.intro_summary}
                </p>
              )}

              {/* ============================================
                  EVENT HIGHLIGHTS
                  ============================================ */}

              {/* REMOVED: Hardcoded highlight list */}

              {/* UPDATED: Render highlights from database */}

              {Array.isArray(event.highlights) &&
                event.highlights.length > 0 && (
                  <>
                    <h3 className="mt-5 text-base sm:text-lg font-semibold text-gray-900">
                      Event Highlights:
                    </h3>

                    <ul className="mt-2 list-disc pl-5 space-y-2">

                      {event.highlights.map((highlight) => (
                        <li key={highlight.id}>
                          {highlight.highlight_text}
                        </li>
                      ))}

                    </ul>
                  </>
                )}

              {/* ============================================
                  CLOSING SUMMARY
                  ============================================ */}

              {/* REMOVED: Hardcoded closing paragraph */}

              {/* UPDATED: Closing summary from database */}

              {event.closing_summary && (
                <p className="mt-4 whitespace-pre-line">
                  {event.closing_summary}
                </p>
              )}

            </div>
          </div>

          {/* ============================================
              RIGHT: EVENT INFO CARD
              ============================================ */}

          <div className="relative w-full min-w-0">
            <div className="flex w-full min-w-0 justify-center lg:justify-end">

              <EventInfoCard
                title={event.title}
                dateLabel={`Event Date: ${event.date}`}
                categoryLabel={`Category: ${
                  event.type || "General"
                }`}
                joinHref="/contacts"
              />

            </div>
          </div>

        </div>
      </div>

      {/* Edit Event Modal */}
        {manageModal === "edit" && event && (
          <EditEventModal
            event={event}
            onClose={() => setManageModal(null)}
            onSaved={() => {
              console.log("Refreshing event details");

              setManageModal(null);
              setRefreshKey((prev) => prev + 1);
            }}
          />
        )}

        {/* Delete Event Modal */}
        {manageModal === 'delete' && event && (
          <DeleteEventModal
            event={event}
            onClose={() => setManageModal(null)}
            onDeleted={() => {
              setManageModal(null);
              router.push('/events');
            }}
          />
        )}

      {/* ============================================
          MORE EVENTS
          ============================================ */}

      {(moreEventsLoading ||
        moreEventsError ||
        moreEvents.length > 0) && (

        <section className="w-full bg-[#F5F5F5] py-10 md:py-12 lg:py-16">

          <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-8">

            <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-gray-900">
              More Events
            </h2>

            {/* Loading state */}

            {moreEventsLoading && (
              <p className="mt-6 text-center text-gray-500">
                Loading more events...
              </p>
            )}

            {/* Error state */}

            {!moreEventsLoading && moreEventsError && (
              <p className="mt-6 text-center text-gray-500">
                Unable to load more events.
              </p>
            )}

            {/* Related Event Cards */}

            {!moreEventsLoading && !moreEventsError && (
              <div className="mt-6 md:mt-10 grid w-full min-w-0 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">

                {moreEvents.map((item) => (
                  <div key={item.id} className="w-full min-w-0">
                    <EventCard event={item} />
                  </div>
                ))}

              </div>
            )}

          </div>
        </section>
      )}

    </main>
  );
}
