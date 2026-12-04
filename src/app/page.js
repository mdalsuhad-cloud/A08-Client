import Link from "next/link";
import {
  Heart,
  HandHeart,
  Users,
  Sprout,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import EventGrid from "@/components/event-grid";

async function getEvents() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/events/recent`,
      { cache: "no-store" },
    );
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export default async function Home() {
  const events = await getEvents();
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">WINTER WARMTH CAMPAIGN · DHAKA</div>
            <h1>
              A warmer winter
              <br />
              starts with <em>you.</em>
            </h1>
            <p className="hero-copy">
              A jacket. A blanket. A little kindness. Join neighbours across
              Dhaka as we bring warmth, dignity and hope to families who need it
              most.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/upcoming-events">
                Explore events <ArrowRight size={17} />
              </Link>
               </div>
          
          </div>
          <div className="hero-photo">
            <img
              src="https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=1100"
              alt="Snowy winter landscape and warm winter clothing campaign"
            />
            </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">FIND YOUR NEXT GOOD DEED</div>
              <h2>Upcoming community events</h2>
              <p className="section-sub">
                Discover the latest opportunities to help across your
                neighbourhood.
              </p>
            </div>
          </div>
          <EventGrid events={events} />
        </div>
      </section>
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">THE MOMENTS THAT MATTER</div>
              <h2>Little acts. Lasting warmth.</h2>
              <p className="section-sub">
                Community care is built one thoughtful moment at a time.
              </p>
            </div>
          </div>
          <div className="gallery-grid">
            <img
              src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=900"
              alt="Volunteers helping community"
            />
            <img
              src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=700"
              alt="Volunteers together"
            />
            <img
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=700"
              alt="Community support"
            />
            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=700"
              alt="Donation boxes"
            />
            <img
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=700"
              alt="People working together"
            />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="newsletter">
            <div>
              <div className="eyebrow">STAY IN THE LOOP</div>
              <h2>Good things are happening.</h2>
              <p className="section-sub">
                Get community stories and upcoming campaign updates in your
                inbox.
              </p>
            </div>
            <form className="newsletter-form" action="#">
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Email address"
              />
              <button className="btn btn-primary" type="button">
                Count me in
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
