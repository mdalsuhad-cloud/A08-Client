
"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";
import Image from "next/image";

export default function JoinedEvents() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = session?.user;

  useEffect(() => {
    if (isPending) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    let active = true;

    async function loadJoinedEvents() {
      try {
        setLoading(true);

        const data = await api("/api/joined", {
          auth: true,
        });

        if (active) {
          setItems(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        if (active) {
          toast.error(error.message || "Could not load joined events.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadJoinedEvents();

    return () => {
      active = false;
    };
  }, [isPending, user, router]);

  if (!isPending && !user) return null;

  if (isPending || loading) {
    return (
      <section className="container section">
        <div className="skeleton" />
      </section>
    );
  }

  return (
    <section className="container section">
      <div className="eyebrow">YOUR COMMUNITY CALENDAR</div>

      <h1 className="page-heading">Joined events</h1>

      <p className="section-sub">
        The causes and community moments you have signed up for.
      </p>

      {!items.length ? (
        <div className="empty-state">
          <h3>No joined events yet.</h3>

          <Link className="btn btn-primary" href="/upcoming-events">
            Explore events
          </Link>
        </div>
      ) : (
        items.map((item) => (
          <div className="list-row" key={item._id}>
            <div className="list-row-main">
              <Image
                src={item.thumbnail}
                alt={item.title}
                width={100}
                height={100}
              />

              <div>
                <strong>{item.title}</strong>

                <p>
                  {item.location} ·{" "}
                  {new Date(item.eventDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            <Link
              className="text-link"
              href={`/events/${item.eventId}`}
            >
              View details
            </Link>
          </div>
        ))
      )}
    </section>
  );
}
