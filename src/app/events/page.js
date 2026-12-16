
"use client";

import Link from "next/link";

// UPDATED: Added useEffect and useCallback
import {
  useMemo,
  useState,
  useEffect,
  useCallback,
} from "react";

import Button from "@/components/UI/Button";
import { EventCard } from "@/components/EventCard/EventCard";
import Modal from "@/components/FormModal/Modal";
import BulletInput from "@/components/BulletInput/BulletInput";
import Dropdown from "@/components/Dropdown/Dropdown";

import { useSession } from "next-auth/react";

const EVENT_TYPES = [
  { value: "exhibition", label: "Exhibition" },
  { value: "seminar", label: "Seminar" },
  { value: "workshop", label: "Workshop" },
];

const PLACEHOLDER_IMAGE = "/event_card_1.png";

// ============================================
// HELPER FUNCTIONS
// ============================================

// ADDED: Generate slug from event name
function createSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// ADDED: Read API responses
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

// ADDED: Get today's date in Jakarta (YYYY-MM-DD)
function getTodayDate() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

// ADDED: Extract date without time
function normalizeDate(value) {
  if (typeof value !== "string") return null;

  const match = value.match(/^\d{4}-\d{2}-\d{2}/);

  return match ? match[0] : null;
}

// ADDED: Format date for EventCard
function formatEventDate(value) {
  const date = normalizeDate(value);

  if (!date) return "Date TBA";

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

// ADDED: Capitalize event category
function capitalizeFirst(value) {
  if (!value) return "";

  return value.charAt(0).toUpperCase() + value.slice(1);
}

// ============================================
// UPLOAD EVENT IMAGE TO AWS S3
// ============================================

async function uploadEventImage(file) {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!allowedTypes.includes(file.type)) {
    throw new Error(
      "Only JPEG, PNG and WebP images are supported"
    );
  }

  // STEP 1: Request presigned URL
  const presignResponse = await fetch(
    "/api/images/presign",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "same-origin",
      body: JSON.stringify({
        fileName: file.name,
        contentType: file.type,
      }),
    }
  );

  const { uploadUrl, imageKey } =
    await readApiResponse(presignResponse);

  if (!uploadUrl || !imageKey) {
    throw new Error("Invalid S3 presign response");
  }

  // STEP 2: Upload image directly to S3
  const uploadResponse = await fetch(uploadUrl, {
    method: "PUT",
    headers: {
      "Content-Type": file.type,
    },
    body: file,
  });

  if (!uploadResponse.ok) {
    throw new Error(
      `Image upload failed (${uploadResponse.status})`
    );
  }

  // STEP 3: Return persistent S3 object key
  return imageKey;
}

// ============================================
// RESOLVE EVENT IMAGE
// ============================================

async function resolveEventImage(event) {
  const imageKey = event.image_url;

  if (!imageKey) {
    return {
      ...event,
      resolved_image_url: PLACEHOLDER_IMAGE,
    };
  }

  // Support existing full image URLs or local images
  if (
    /^https?:\/\//i.test(imageKey) ||
    imageKey.startsWith("/")
  ) {
    return {
      ...event,
      resolved_image_url: imageKey,
    };
  }

  // Otherwise, treat image_url as an S3 object key
  try {
    const response = await fetch(
      `/api/images?key=${encodeURIComponent(imageKey)}`,
      {
        cache: "no-store",
      }
    );

    const data = await readApiResponse(response);

    return {
      ...event,
      resolved_image_url:
        data.imageUrl || PLACEHOLDER_IMAGE,
    };
  } catch (error) {
    console.error("Event image resolution failed:", error);

    return {
      ...event,
      resolved_image_url: PLACEHOLDER_IMAGE,
    };
  }
}

// ============================================
// EVENTS PAGE
// ============================================

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [open, setOpen] = useState(false);

  // ADDED: Event catalog state
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ADDED: Event form state
  const [name, setName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [introSummary, setIntroSummary] = useState("");
  const [closingSummary, setClosingSummary] = useState("");
  const [imageFile, setImageFile] = useState(null);

  // Existing form state
  const [highlights, setHighlights] = useState([]);
  const [eventType, setEventType] = useState("");

  // ADDED: Form submission state
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const { status } = useSession();
  const isLoggedIn = status === "authenticated";

  // ============================================
  // GET /api/events
  // ============================================

  const fetchEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/events", {
        cache: "no-store",
      });

      const data = await readApiResponse(response);

      // Your GET endpoint returns an array directly
      if (!Array.isArray(data)) {
        throw new Error("Invalid events response");
      }

      // Resolve image URLs
      const eventsWithImages = await Promise.all(
        data.map(resolveEventImage)
      );

      setEvents(eventsWithImages);

      return true;
    } catch (error) {
      console.error("Fetch events error:", error);
      setError(error.message);

      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch events when page loads
  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  // ============================================
  // FILTER UPCOMING AND PAST EVENTS
  // ============================================

  // REMOVED:
  // Hardcoded upcomingEvents and pastEvents arrays

  // REPLACED:
  // Dynamically filter events fetched from MariaDB

  const today = getTodayDate();

  const upcomingEvents = useMemo(() => {
    return events
      .filter((event) => {
        const date = normalizeDate(event.event_date);

        return date && date >= today;
      })
      .sort((a, b) =>
        normalizeDate(a.event_date).localeCompare(
          normalizeDate(b.event_date)
        )
      );
  }, [events, today]);

  const pastEvents = useMemo(() => {
    return events
      .filter((event) => {
        const date = normalizeDate(event.event_date);

        return date && date < today;
      })
      .sort((a, b) =>
        normalizeDate(b.event_date).localeCompare(
          normalizeDate(a.event_date)
        )
      );
  }, [events, today]);

  const visibleEvents =
    activeTab === "upcoming"
      ? upcomingEvents
      : pastEvents;

  // ============================================
  // RESET FORM
  // ============================================

  function resetForm() {
    setName("");
    setEventDate("");
    setIntroSummary("");
    setClosingSummary("");
    setEventType("");
    setHighlights([]);
    setImageFile(null);
    setFormError("");
  }

  function closeModal() {
    if (submitting) return;

    setOpen(false);
    resetForm();
  }

  // ============================================
  // POST /api/events
  // ============================================

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    setSubmitting(true);
    setFormError("");
    setSuccessMessage("");

    try {
      // STEP 1: Validate form

      if (!isLoggedIn) {
        throw new Error(
          "You must be logged in to create an event"
        );
      }

      if (!name.trim()) {
        throw new Error("Event name is required");
      }

      if (!eventDate) {
        throw new Error("Event date is required");
      }

      if (!eventType) {
        throw new Error("Event type is required");
      }

      const slug = createSlug(name);

      if (!slug) {
        throw new Error("Invalid event name");
      }

      // STEP 2: Format event highlights

      const formattedHighlights = highlights
        .filter(
          (highlight) =>
            typeof highlight === "string" &&
            highlight.trim()
        )
        .map((highlight) => highlight.trim());

      // STEP 3: Upload image to AWS S3

      let imageKey = null;

      if (imageFile) {
        imageKey = await uploadEventImage(imageFile);
      }

      // STEP 4: Construct API payload

      const payload = {
        name: name.trim(),
        slug,
        intro_summary: introSummary.trim() || null,
        closing_summary: closingSummary.trim() || null,
        event_date: eventDate,
        event_category: eventType,
        image_url: imageKey,
        highlights: formattedHighlights,
      };

      console.log("Event payload:", payload);

      // STEP 5: Send POST request

      const response = await fetch("/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify(payload),
      });

      const result = await readApiResponse(response);

      console.log("Event created:", result);

      // STEP 6: Switch to the correct tab

      setActiveTab(
        eventDate >= getTodayDate()
          ? "upcoming"
          : "past"
      );

      // STEP 7: Reset form and close modal

      resetForm();
      setOpen(false);

      setSuccessMessage("Event created successfully.");

      // STEP 8: Refresh event catalog

      const refreshed = await fetchEvents();

      if (!refreshed) {
        setSuccessMessage(
          "Event created, but the event list could not be refreshed."
        );
      }
    } catch (error) {
      console.error("Create event error:", error);
      setFormError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="w-full min-w-0 font-sans">
      {/* ============================================
          HERO SECTION
          ============================================ */}

        <section
          className="
            relative flex flex-col items-center justify-center
            w-full min-h-[420px] sm:min-h-[480px] lg:min-h-[594px]
            bg-cover bg-center bg-no-repeat
            px-4 sm:px-6 lg:px-8 py-12 md:py-16 text-center
          "
          style={{
            backgroundImage: `
              linear-gradient(
                rgba(0, 0, 0, 0.6),
                rgba(0, 0, 0, 0.6)
              ),
              url('/events_header.jpeg')
            `,
          }}
        >
        <div className="relative z-10 w-full min-w-0 max-w-6xl mx-auto">
          <h1 className="font-bold text-white tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-[64px] leading-tight">
            <span className="block">
              Connecting Knowledge &
            </span>

            <span className="block">
              Innovation
            </span>
          </h1>

          <p className="mt-4 md:mt-6 mx-auto max-w-3xl text-white text-sm sm:text-base md:text-lg leading-relaxed font-normal">
            Stay updated with our latest activities, from
            international medical exhibitions to
            professional healthcare workshops. We believe
            in building progress through collaboration
            and shared expertise.
          </p>
        </div>
      </section>

      {/* ============================================
          EVENTS SECTION
          ============================================ */}

      <div className="w-full bg-[#F5F5F5] py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">

        {/* Event Tabs */}
        <div
          className="
            grid grid-cols-1 min-[360px]:grid-cols-2
            w-full max-w-[440px] mx-auto
            gap-3 sm:gap-5
            mb-8
          "
        >
          <button
            type="button"
            onClick={() => setActiveTab("upcoming")}
            aria-pressed={activeTab === "upcoming"}
            className={`
              w-full min-w-0 min-h-[44px]
              rounded-full
              px-3 sm:px-6
              py-3 sm:py-4
              text-xs sm:text-sm md:text-base
              font-medium text-white
              whitespace-normal
              transition-colors duration-200
              ${
                activeTab === "upcoming"
                  ? "bg-[#2867AD]"
                  : "bg-gray-500 hover:bg-gray-600"
              }
            `}
          >
            Upcoming Events
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("past")}
            aria-pressed={activeTab === "past"}
            className={`
              w-full min-w-0 min-h-[44px]
              rounded-full
              px-3 sm:px-6
              py-3 sm:py-4
              text-xs sm:text-sm md:text-base
              font-medium text-white
              whitespace-normal
              transition-colors duration-200
              ${
                activeTab === "past"
                  ? "bg-[#2867AD]"
                  : "bg-gray-500 hover:bg-gray-600"
              }
            `}
          >
            Past Events
          </button>
        </div>

        {/* UPDATED: Dynamic section heading */}

        <div className="mt-6 mb-6 text-center">
          <h2
            className="text-black font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight"
            style={{
              textShadow: "0px 2px 0px rgba(0,0,0,0.12)",
            }}
          >
            {activeTab === "upcoming"
              ? "Discover Our Upcoming Events"
              : "Event Highlights & Milestones"}
          </h2>

          <p className="text-sm sm:text-base leading-relaxed mt-3 max-w-2xl mx-auto">
            {activeTab === "upcoming"
              ? "Explore our upcoming healthcare exhibitions, seminars and workshops."
              : "A look back at our participation in major healthcare forums and exhibitions across the region."}
          </p>
        </div>

        {/* ADDED: Success message */}

        {successMessage && (
          <div
            role="status"
            className="mx-auto mb-6 max-w-[1100px] rounded-lg border border-green-200 bg-green-50 p-4 text-green-700"
          >
            {successMessage}
          </div>
        )}

        {/* ============================================
            EVENT CARDS
            ============================================ */}

        <div className="flex justify-center">
          <div className="grid w-full min-w-0 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6 max-w-[1100px]">

            {/* Loading state */}

            {loading && (
              <p className="col-span-full text-center text-gray-500">
                Loading events...
              </p>
            )}

            {/* Error state */}

            {!loading && error && (
              <div className="col-span-full min-w-0 break-words text-center">
                <p className="text-red-600">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={fetchEvents}
                  className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-white"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Empty state */}

            {!loading &&
              !error &&
              visibleEvents.length === 0 && (
                <p className="col-span-full text-center text-gray-500">
                  {activeTab === "upcoming"
                    ? "No upcoming events at the moment."
                    : "No past events available."}
                </p>
              )}

            {/* UPDATED: Map database fields to EventCard */}

            {!loading &&
              !error &&
              visibleEvents.map((event) => (
                <div key={event.id} className="w-full min-w-0">
                <EventCard
                  event={{
                    ...event,
                    title: event.name,
                    summary: event.intro_summary || "",
                    image:
                      event.resolved_image_url ||
                      PLACEHOLDER_IMAGE,
                    type: capitalizeFirst(
                      event.event_category
                    ),
                    date: formatEventDate(
                      event.event_date
                    ),
                  }}
                />
                </div>
              ))}
          </div>
        </div>

        {/* ============================================
            ADD EVENT BUTTON
            ============================================ */}

        <div className="mt-10 flex justify-center">
          {isLoggedIn && (
            <Button
              onClick={() => {
                setFormError("");
                setOpen(true);
              }}
              className="w-full max-w-xs sm:w-auto min-h-12 rounded-xl bg-blue-600 px-6 sm:px-10 py-3 text-white font-medium shadow hover:bg-blue-700"
            >
              Add Event
            </Button>
          )}
        </div>

        {/* ============================================
            ADD EVENT MODAL
            ============================================ */}

        <Modal
          isOpen={open}
          onClose={closeModal}
        >
          <h2 className="text-xl font-bold">
            Add Event
          </h2>

          {/* UPDATED: Connected form to POST handler */}

          <form
            onSubmit={handleSubmit}
            className="mt-4 w-full min-w-0 space-y-4"
          >
            {/* Event Name */}

            <input
              type="text"
              placeholder="Event Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={255}
              className="block w-full min-w-0 max-w-full rounded-lg border p-3 text-base"
            />

            {/* Event Image */}

            <div>
              <label
                htmlFor="event-image"
                className="mb-2 block font-medium"
              >
                Card Image
              </label>

              <input
                id="event-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) =>
                  setImageFile(
                    e.target.files?.[0] ?? null
                  )
                }
                className="block w-full min-w-0 max-w-full rounded-lg border p-3 text-base"
              />

              {imageFile && (
                <p className="mt-1 break-all text-sm text-gray-500">
                  Selected: {imageFile.name}
                </p>
              )}
            </div>

            {/* Event Date */}

            <div>
              <label
                htmlFor="event-date"
                className="mb-2 block font-medium"
              >
                Event Date
              </label>

              <input
                id="event-date"
                type="date"
                value={eventDate}
                onChange={(e) =>
                  setEventDate(e.target.value)
                }
                required
                className="block w-full min-w-0 max-w-full rounded-lg border p-3 text-base"
              />
            </div>

            {/* Introduction Summary */}

            <textarea
              placeholder="Event Description"
              value={introSummary}
              onChange={(e) =>
                setIntroSummary(e.target.value)
              }
              rows={4}
              className="block w-full min-w-0 max-w-full resize-y rounded-lg border p-3 text-base"
            />

            {/* Closing Summary */}

            <textarea
              placeholder="Event Conclusion"
              value={closingSummary}
              onChange={(e) =>
                setClosingSummary(e.target.value)
              }
              rows={4}
              className="block w-full min-w-0 max-w-full resize-y rounded-lg border p-3 text-base"
            />

            {/* Event Highlights */}

            <BulletInput
              label="Event Highlights"
              value={highlights}
              onChange={setHighlights}
            />

            {/* Event Type */}

            <div className="w-full min-w-0 max-w-sm space-y-4 p-0">
              <Dropdown
                label="Event Type"
                items={EVENT_TYPES}

                // REMOVED:
                // value={EVENT_TYPES}

                // FIXED:
                value={eventType}

                onChange={setEventType}
                placeholder="Choose type"
              />
            </div>

            {/* Form Error */}

            {formError && (
              <p
                role="alert"
                className="break-words text-sm text-red-600"
              >
                {formError}
              </p>
            )}

            {/* Submit Button */}

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-12 rounded-lg bg-blue-600 px-4 py-3 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting
                ? "Creating Event..."
                : "Submit"}
            </button>
          </form>
        </Modal>
      </div>

      {/* ============================================
          CONTACT SECTION
          ============================================ */}

      <section className="w-full bg-[#2867AD] py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <h2 className="text-white font-semibold text-2xl sm:text-3xl md:text-4xl leading-tight max-w-3xl">
          Interested in Partnering for
          <br className="hidden sm:block" />{" "}
          an Event?
        </h2>

        <p className="text-white text-sm sm:text-base mt-4 leading-relaxed max-w-2xl">
          Whether it’s a clinical workshop or a grand exhibition, we are open to
          meaningful collaborations.
        </p>

        <Link
          href="/contacts"
          className="inline-flex items-center justify-center w-full max-w-sm sm:w-auto min-h-12 mt-6 md:mt-8 bg-[#FFC526] hover:bg-[#F0B515] text-gray-900 text-sm sm:text-base font-medium px-6 py-3 rounded-full transition-colors"
        >
          Contact Our Event Team
        </Link>
      </section>
    </main>
  );
}
