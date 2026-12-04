"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { useSession } from "@/lib/auth-client";

export default function CreateEvent() {
  const { data: session, isPending } = useSession(),
    router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    eventType: "Donation",
    thumbnail: "",
    location: "Mirpur 10, Dhaka",
    eventDate: "",
  });
  const [busy, setBusy] = useState(false);
  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function submit(e) {
    e.preventDefault();
    if (!session?.user) {
      router.push("/login");
      return;
    }
    if (new Date(form.eventDate) <= new Date()) {
      toast.error("Choose a future date.");
      return;
    }
    setBusy(true);
    try {
      await api("/api/events", {
        method: "POST",
        auth: true,
        body: JSON.stringify(form),
      });
      toast.success("Event created successfully!");
      router.push("/upcoming-events");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusy(false);
    }
  }
  if (isPending)
    return (
      <div className="container section">
        <div className="skeleton" />
      </div>
    );
  if (!session?.user) {
    return (
      <div className="container section">
        <div className="empty-state">
          <h3>Please login to create an event</h3>
          <button
            className="btn btn-primary"
            onClick={() => router.push("/login")}
          >
            Login
          </button>
        </div>
      </div>
    );
  }
  return (
    <section className="form-shell">
      <div className="eyebrow">START SOMETHING GOOD</div>
      <h1 className="page-heading">Create an event</h1>
      <p className="section-sub">
        Bring your community together around a cause that matters.
      </p>
      <form onSubmit={submit}>
        <div className="form-grid">
          <div className="field full">
            <label>Event title</label>
            <input
              name="title"
              required
              minLength={5}
              maxLength={100}
              value={form.title}
              onChange={change}
              placeholder="Winter Clothes Distribution"
            />
          </div>
          <div className="field full">
            <label>Description</label>
            <textarea
              name="description"
              required
              minLength={20}
              maxLength={1500}
              value={form.description}
              onChange={change}
              placeholder="Tell volunteers what the event is about..."
            />
          </div>
          <div className="field">
            <label>Event type</label>
            <select name="eventType" value={form.eventType} onChange={change}>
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
          <div className="field">
            <label>Event date</label>
            <input
              type="date"
              name="eventDate"
              required
              min={new Date(Date.now() + 86400000).toISOString().slice(0, 10)}
              value={form.eventDate}
              onChange={change}
            />
          </div>
          <div className="field full">
            <label>Thumbnail image URL</label>
            <input
              type="url"
              name="thumbnail"
              required
              value={form.thumbnail}
              onChange={change}
              placeholder="https://example.com/event.jpg"
            />
          </div>
          <div className="field full">
            <label>Location</label>
            <input
              name="location"
              required
              value={form.location}
              onChange={change}
              placeholder="Mirpur 10, Dhaka"
            />
          </div>
        </div>
        <button className="btn btn-primary" disabled={busy}>
          {busy ? "Creating..." : "Publish event"}
        </button>
      </form>
    </section>
  );
}
