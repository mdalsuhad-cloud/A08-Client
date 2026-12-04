
"use client";

import { useEffect, useState, useCallback } from "react";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function ManageEvents() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);

  // Load events created by the logged-in user
  const load = useCallback(async () => {
    try {
      setLoading(true);

      const data = await api("/api/events/mine", {
        auth: true,
      });

      setEvents(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error(error.message || "Failed to load your events.");
      setEvents([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPending) return;

    let active = true;
    queueMicrotask(() => {
      if (!active) return;

      if (session?.user) {
        load();
      } else {
        setLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, [isPending, session, load]);

  // Delete event
  async function remove(id) {
    if (!confirm("Delete this event permanently?")) return;

    try {
      await api(`/api/events/${id}`, {
        method: "DELETE",
        auth: true,
      });

      setEvents((previous) =>
        previous.filter((event) => event._id !== id)
      );

      toast.success("Event deleted successfully.");
    } catch (error) {
      toast.error(error.message || "Failed to delete event.");
    }
  }

  // Update event
  async function save(event) {
    event.preventDefault();

    if (!editing) return;

    setBusy(true);

    try {
      await api(`/api/events/${editing._id}`, {
        method: "PUT",
        auth: true,
        body: JSON.stringify(editing),
      });

      toast.success("Event updated successfully.");

      setEditing(null);
      await load();
    } catch (error) {
      toast.error(error.message || "Failed to update event.");
    } finally {
      setBusy(false);
    }
  }

  // Loading state
  if (isPending || loading) {
    return (
      <section className="container section">
        <div className="skeleton" />
      </section>
    );
  }

  // Login required
  if (!session?.user) {
    return (
      <section className="container section">
        <div className="empty-state">
          <h3>Login required</h3>

          <button
            className="btn btn-primary"
            onClick={() => router.push("/login")}
          >
            Login
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="container section">
      <div className="eyebrow">YOUR INITIATIVES</div>

      <h1 className="page-heading">Manage Events</h1>

      <p className="section-sub">
        Update event details or remove an event you created.
      </p>

      {/* Events list */}
      {!events.length ? (
        <div className="empty-state">
          <h3>You haven &apos;t created an event yet.</h3>

          <button
            className="btn btn-primary"
            onClick={() => router.push("/create-event")}
          >
            Create your first event
          </button>
        </div>
      ) : (
        events.map((event) => (
          <div className="list-row" key={event._id}>
            <div className="list-row-main">
              <Image
                src={event.thumbnail}
                alt={event.title}
                width={120}
                height={80}
                unoptimized
              />

              <div>
                <strong>{event.title}</strong>

                <p>
                  {event.location} ·{" "}
                  {new Date(event.eventDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="actions">
              <button
                className="small-btn"
                onClick={() =>
                  setEditing({
                    ...event,
                    eventDate: new Date(event.eventDate)
                      .toISOString()
                      .slice(0, 10),
                  })
                }
              >
                Edit
              </button>

              <button
                className="small-btn danger"
                onClick={() => remove(event._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}

      {/* Edit event form */}
      {editing && (
        <div className="form-shell">
          <h2>Edit Event</h2>

          <form onSubmit={save}>
            <div className="field">
              <label>Title</label>

              <input
                type="text"
                required
                value={editing.title || ""}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    title: e.target.value,
                  })
                }
              />
            </div>

            <div className="field">
              <label>Description</label>

              <textarea
                required
                value={editing.description || ""}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    description: e.target.value,
                  })
                }
              />
            </div>

            <div className="field">
              <label>Event Date</label>

              <input
                type="date"
                required
                min={new Date(Date.now() + 86400000)
                  .toISOString()
                  .slice(0, 10)}
                value={editing.eventDate || ""}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    eventDate: e.target.value,
                  })
                }
              />
            </div>

            <div className="field">
              <label>Location</label>

              <input
                type="text"
                required
                value={editing.location || ""}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    location: e.target.value,
                  })
                }
              />
            </div>

            <div className="field">
              <label>Image URL</label>

              <input
                type="url"
                required
                value={editing.thumbnail || ""}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    thumbnail: e.target.value,
                  })
                }
              />
            </div>

            <div className="field">
              <label>Event Type</label>

              <select
                required
                value={editing.eventType || "Other"}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    eventType: e.target.value,
                  })
                }
              >
                {[
                  "Cleanup",
                  "Plantation",
                  "Donation",
                  "Food Distribution",
                  "Education",
                  "Healthcare",
                  "Other",
                ].map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={busy}
            >
              {busy ? "Saving..." : "Save Changes"}
            </button>

            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setEditing(null)}
              disabled={busy}
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
