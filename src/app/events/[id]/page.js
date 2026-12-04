"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { formatDate } from "@/components/event-card";
import { MapPin, CalendarDays, HeartHandshake } from "lucide-react";
import { toast } from "sonner";

export default function EventDetails() {
  const { id } = useParams(),
    router = useRouter(),
    { data: session } = useSession();
  const [event, setEvent] = useState(null),
    [loading, setLoading] = useState(true),
    [joining, setJoining] = useState(false);
  useEffect(() => {
    api(`/api/events/${id}`)
      .then(setEvent)
      .catch((e) => toast.error(e.message))
      .finally(() => setLoading(false));
  }, [id]);
  async function join() {
    if (!session?.user) {
      router.push("/login");
      return;
    }
    setJoining(true);
    try {
      await api(`/api/events/${id}/join`, { method: "POST", auth: true });
      toast.success("You joined this event. Thank you!");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setJoining(false);
    }
  }
  if (loading)
    return (
      <section className="container section">
        <div className="skeleton" />
      </section>
    );
  if (!event)
    return (
      <section className="container section">
        <div className="empty-state">Event not found.</div>
      </section>
    );
  return (
    <section className="container detail-grid">
      <div>
        <img className="detail-image" src={event.thumbnail} alt={event.title} />
        <div className="eyebrow" style={{ marginTop: 28 }}>
          {event.eventType} · COMMUNITY CAMPAIGN
        </div>
        <h1 className="page-heading">{event.title}</h1>
        <p className="section-sub">{event.description}</p>
      </div>
      <aside className="detail-panel">
        <h2>Event details</h2>
        <p>
          <MapPin size={16} style={{ display: "inline", marginRight: 8 }} />
          {event.location}
        </p>
        <p>
          <CalendarDays
            size={16}
            style={{ display: "inline", marginRight: 8 }}
          />
          {formatDate(event.eventDate)}
        </p>
        <p>
          Organized by{" "}
          <strong>{event.creatorName || event.creatorEmail}</strong>
        </p>
        <button
          className="btn btn-primary"
          style={{ width: "100%", marginTop: 18 }}
          onClick={join}
          disabled={joining}
        >
          <HeartHandshake size={17} />
          {joining ? "Joining..." : "Join this event"}
        </button>
        <p className="notice" style={{ marginTop: 18 }}>
          Your participation helps make this community initiative possible.
          Please arrive on time and follow the organizer's instructions.
        </p>
      </aside>
    </section>
  );
}
