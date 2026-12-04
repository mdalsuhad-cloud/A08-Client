
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, updateUser } from "@/lib/auth-client";

import {
  User,
  Mail,
  CalendarDays,
  ArrowLeft,
  Camera,
  Save,
  Loader2,
  HeartHandshake,
  Pencil,
  X,
} from "lucide-react";

export default function ProfilePage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const user = session?.user;

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setImage(user.image || "");
    }
  }, [user]);

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  const handleEdit = () => {
    setName(user.name || "");
    setImage(user.image || "");
    setMessage("");
    setError("");
    setEditing(true);
  };

  const handleCancel = () => {
    setName(user.name || "");
    setImage(user.image || "");
    setEditing(false);
    setError("");
  };

  const handleSave = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (image.trim()) {
      try {
        const url = new URL(image.trim());

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Invalid URL");
        }
      } catch {
        setError("Please enter a valid image URL.");
        return;
      }
    }

    setSaving(true);

    try {
      const result = await updateUser({
        name: name.trim(),
        image: image.trim() || null,
      });

      if (result?.error) {
        throw new Error(
          result.error.message || "Profile update failed."
        );
      }

      setMessage("Your profile has been updated successfully!");
      setEditing(false);

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  if (isPending || !user) {
    return (
      <div className="container profile-loading">
        <Loader2 className="spin" size={28} />
        <p>Loading your profile...</p>
      </div>
    );
  }

  const avatar =
    user.image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user.name || "Volunteer"
    )}&background=d8edb8&color=176b4b`;

  const previewAvatar =
    image.trim() ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      name || "Volunteer"
    )}&background=d8edb8&color=176b4b`;

  return (
    <main className="profile-page">
      <div className="container">

        <Link href="/upcoming-events" className="profile-back">
          <ArrowLeft size={18} />
          Back to Upcoming Events
        </Link>

        <div className="profile-card">

          {/* Profile Header */}
          <div className="profile-header">

            <div className="profile-avatar">
              <img
                src={editing ? previewAvatar : avatar}
                alt="Profile picture"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://ui-avatars.com/api/?name=Volunteer&background=d8edb8&color=176b4b";
                }}
              />

              {editing && (
                <span className="camera-icon">
                  <Camera size={17} />
                </span>
              )}
            </div>

            <h1>{user.name || "Volunteer"}</h1>
            <p>{user.email}</p>

            <span className="profile-status">
              <HeartHandshake size={15} />
              TogetherWe Member
            </span>

          </div>

          {/* Profile Information */}
          <div className="profile-details">

            <div className="profile-title-row">
              <div>
                <h2>Personal Information</h2>
                <p>Manage your account information.</p>
              </div>

              {!editing && (
                <button
                  className="profile-edit-btn"
                  onClick={handleEdit}
                >
                  <Pencil size={16} />
                  Edit Profile
                </button>
              )}
            </div>

            {message && (
              <div className="profile-success">
                {message}
              </div>
            )}

            {error && (
              <div className="profile-error">
                {error}
              </div>
            )}

            {editing ? (
              <form onSubmit={handleSave}>

                <label className="profile-label">
                  Full Name
                </label>

                <div className="profile-input-wrapper">
                  <User size={19} />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    maxLength={100}
                    required
                  />
                </div>

                <label className="profile-label">
                  Email Address
                </label>

                <div className="profile-input-wrapper disabled-input">
                  <Mail size={19} />
                  <input
                    type="email"
                    value={user.email || ""}
                    disabled
                  />
                </div>

                <small className="profile-hint">
                  Email cannot be changed from this page.
                </small>

                <label className="profile-label">
                  Profile Picture URL
                </label>

                <div className="profile-input-wrapper">
                  <Camera size={19} />
                  <input
                    type="url"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://example.com/photo.jpg"
                  />
                </div>

                <small className="profile-hint">
                  Enter a publicly accessible image URL.
                </small>

                <div className="profile-form-actions">

                  <button
                    type="button"
                    className="profile-cancel-btn"
                    onClick={handleCancel}
                    disabled={saving}
                  >
                    <X size={17} />
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="profile-save-btn"
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <Loader2 size={17} className="spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={17} />
                        Save Changes
                      </>
                    )}
                  </button>

                </div>
              </form>

            ) : (
              <div className="profile-view">

                <div className="profile-info-item">
                  <div className="profile-info-icon">
                    <User size={20} />
                  </div>
                  <div>
                    <small>Full Name</small>
                    <p>{user.name || "Not available"}</p>
                  </div>
                </div>

                <div className="profile-info-item">
                  <div className="profile-info-icon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <small>Email Address</small>
                    <p>{user.email || "Not available"}</p>
                  </div>
                </div>

                <div className="profile-info-item">
                  <div className="profile-info-icon">
                    <CalendarDays size={20} />
                  </div>
                  <div>
                    <small>Member Since</small>
                    <p>
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            }
                          )
                        : "Not available"}
                    </p>
                  </div>
                </div>

                <div className="profile-info-item">
                  <div className="profile-info-icon">
                    <HeartHandshake size={20} />
                  </div>
                  <div>
                    <small>Account ID</small>
                    <p>{user.id}</p>
                  </div>
                </div>

              </div>
            )}

          </div>
        </div>
      </div>
    </main>
  );
}
