"use client";
import { useEffect, useState } from "react";
import EventGrid from "@/components/event-grid";
import { api } from "@/lib/api";

export default function UpcomingEvents() {
  const [events, setEvents] = useState([]),
    [loading, setLoading] = useState(true),
    [search, setSearch] = useState(""),
    [type, setType] = useState("All");
  useEffect(() => {
    api("/api/events")
      .then(setEvents)
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, []);
  const filtered = events.filter(
    (e) =>
      (e.title + " " + e.location)
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (type === "All" || e.eventType === type),
  );
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow">FIND YOUR WAY TO HELP</div>
          <h1 className="page-heading">Upcoming events</h1>
          <p>
            Find a local cause, meet your community and be part of something
            good.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="search-row">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by event or location..."
            />
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option>All</option>
              {[
                "Cleanup",
                "Plantation",
                "Donation",
                "Food Distribution",
                "Education",
                "Healthcare",
                "Other",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
          {loading ? (
            <div className="event-grid">
              {[1, 2, 3].map((x) => (
                <div className="skeleton" key={x} />
              ))}
            </div>
          ) : (
            <EventGrid events={filtered} />
          )}
        </div>
      </section>
    </>
  );
}
