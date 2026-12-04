import Link from "next/link";
import Image from "next/image";
import { MapPin, CalendarDays, ArrowUpRight } from "lucide-react";

export function formatDate(date) {
  return new Intl.DateTimeFormat("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export default function EventCard({ event }) {
  return (
    <article className="event-card">
      <div className="event-image-wrap">
        <Image
          src={
            event.thumbnail ||
            "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=900"
          }
          alt={event.title}
          width={900}
          height={600}
          unoptimized
        />
        <span className="event-tag">{event.eventType}</span>
      </div>
      <div className="event-card-body">
        <div className="eyebrow">COMMUNITY EVENT</div>
        <h3>{event.title}</h3>
        <p className="event-description">{event.description}</p>
        <div className="event-meta">
          <span>
            <MapPin size={15} />
            {event.location}
          </span>
          <span>
            <CalendarDays size={15} />
            {formatDate(event.eventDate)}
          </span>
        </div>
        <Link className="text-link" href={`/events/${event._id}`}>
          View event <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
/*  */
