import BaseCard from "../BaseCard/BaseCard";

export function EventCard({ event }) {
  return (
    <BaseCard
      imageSrc={event.image}
      title={event.title}
      description={event.summary}
      href={`/events/${event.slug}`}
      badge={event.type}
      meta={<span>{event.date}</span>}
      ctaLabel="See details"
    />
  );
}
