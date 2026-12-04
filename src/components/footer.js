
import Link from "next/link";
import {
  HeartHandshake,
  ArrowUpRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brand footer-brand">
            <span className="brand-mark">
              <HeartHandshake />
            </span>

            <span>
              Together<span className="brand-accent">We</span>
              <small>COMMUNITY IN ACTION</small>
            </span>
          </Link>
          <div className="socials">
            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
          </div>
        </div>

        <div>
          <h4>Explore</h4>
          <Link href="/upcoming-events">Upcoming events</Link>
          <Link href="/create-event">Create an event</Link>
          <Link href="/joined-events">My participation</Link>
        </div>

        <div>
          <h4>Winter campaign</h4>
          <span>Warm clothes, warmer hearts.</span>
          <span>Mirpur 10, Dhaka</span>
          <span>Volunteer • Donate • Share</span>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} TogetherWe. Built for community good.
        </span>

        <span>Made with care in Bangladesh</span>
      </div>
    </footer>
  );
}
