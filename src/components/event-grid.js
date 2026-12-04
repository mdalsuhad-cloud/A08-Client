import EventCard from "./event-card";
export default function EventGrid({ events }) {
  if (!events?.length)
    return (
      <div className="empty-state">
        <span>🧤</span>
        <h3>No upcoming events yet</h3>
        <p>
          Be the first to create a community activity and bring people together.
        </p>
      </div>
    );
  return (
    <div className="event-grid">
      {events.map((event) => (
        <EventCard key={event._id} event={event} />
      ))}
    </div>
  );
}
