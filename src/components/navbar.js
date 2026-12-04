"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSession, signOut } from "@/lib/auth-client";
import { useTheme } from "next-themes";
import {
  Menu,
  Sun,
  Moon,
  X,
  HeartHandshake,
  ChevronDown,
  User,
  PlusCircle,
  CalendarDays,
  Users,
  LogOut,
} from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const { theme, setTheme } = useTheme();

  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const user = session?.user;

  const handleLogout = () => {
    signOut({
      fetchOptions: {
        onSuccess: () => router.push("/"),
      },
    });
  };

  return (
    <header className="site-nav">
      <div className="container nav-inner">

        {/* Logo */}
        <Link href="/" className="brand">
          <span className="brand-mark">
            <HeartHandshake size={22} />
          </span>
          <span>
            Together<span className="brand-accent">We</span>
            <small>COMMUNITY IN ACTION</small>
          </span>
        </Link>

        {/* Center Navigation */}
        <nav className={`nav-links ${open ? "nav-open" : ""}`}>
          <Link
            href="/upcoming-events"
            onClick={() => setOpen(false)}
          >
            Upcoming Events
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="nav-actions">

          {/* Theme Toggle */}
          <button
            className="icon-button"
            aria-label="Toggle theme"
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
          >
            {theme === "dark" ? (
              <Sun size={18} />
            ) : (
              <Moon size={18} />
            )}
          </button>

          {/* User Profile */}
          {!isPending && (
            user ? (
              <div className="profile-wrapper">

                <button
                  className="profile-trigger"
                  onClick={() => setProfileOpen(!profileOpen)}
                  aria-label="Open profile menu"
                  aria-expanded={profileOpen}
                >
                  <Image
                    src={
                      user.image ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        user.name || "Volunteer"
                      )}&background=d8edb8&color=176b4b`
                    }
                    alt="Profile"
                    width={36}
                    height={36}
                    unoptimized
                  />

                  <ChevronDown
                    size={16}
                    className={profileOpen ? "rotate-icon" : ""}
                  />
                </button>

                {profileOpen && (
                  <div className="profile-dropdown">

                    <div className="dropdown-user">
                      <strong>{user.name}</strong>
                      <small>{user.email}</small>
                    </div>

                    <div className="dropdown-divider" />

                    <Link
                      href="/create-event"
                      onClick={() => setProfileOpen(false)}
                    >
                      <PlusCircle size={17} />
                      Create Event
                    </Link>

                    <Link
                      href="/manage-events"
                      onClick={() => setProfileOpen(false)}
                    >
                      <CalendarDays size={17} />
                      Manage Events
                    </Link>

                    <Link
                      href="/joined-events"
                      onClick={() => setProfileOpen(false)}
                    >
                      <Users size={17} />
                      Joined Events
                    </Link>

                    <Link
                      href="/profile"
                      onClick={() => setProfileOpen(false)}
                    >
                      <User size={17} />
                      User Profile
                    </Link>

                    <div className="dropdown-divider" />

                    <button
                      className="dropdown-logout"
                      onClick={handleLogout}
                    >
                      <LogOut size={17} />
                      Logout
                    </button>

                  </div>
                )}
              </div>
            ) : (
              <Link className="btn btn-primary" href="/login">
                Login
              </Link>
            )
          )}
        </div>

        {/* Mobile Menu */}
        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
}
