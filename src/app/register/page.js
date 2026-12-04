"use client";
import Link from "next/link";
import { useState } from "react";
import { signUp } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function Register() {
  const [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [photoURL, setPhotoURL] = useState(""),
    [password, setPassword] = useState(""),
    [busy, setBusy] = useState(false),
    router = useRouter();
  async function submit(e) {
    e.preventDefault();
    if (
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password) ||
      password.length < 6
    ) {
      toast.error(
        "Password must contain uppercase, lowercase and at least 6 characters.",
      );
      return;
    }
    setBusy(true);
    try {
      const result = await signUp.email({
        name,
        email,
        password,
        image: photoURL || undefined,
      });
      if (result.error) throw new Error(result.error.message);
      toast.success("Account created successfully!");
      router.push("/");
      router.refresh();
    } catch (e) {
      toast.error(e.message || "Registration failed.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="auth-shell">
      <div
        style={{
          textAlign: "center",
          width: "100%",
          color: "#0e0b0b",
          fontSize: 18,
          marginBottom: 20,
          fontWeight: 600,
        }}
      >
        JOIN THE COMMUNITY
      </div>
      <form onSubmit={submit}>
        <div className="field">
          <label>Your name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
          />
        </div>
        <div className="field">
          <label>Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>
        <div className="field">
          <label>Photo URL (optional)</label>
          <input
            type="url"
            value={photoURL}
            onChange={(e) => setPhotoURL(e.target.value)}
            placeholder="https://..."
          />
        </div>
        <div className="field">
          <label>Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
          />
        </div>
        <p className="section-sub" style={{ fontSize: 12 }}>
          Use at least 6 characters, including one uppercase and one lowercase
          letter.
        </p>
        <button
          className="btn btn-primary"
          style={{ width: "100%" }}
          disabled={busy}
        >
          {busy ? "Creating account..." : "Create account"}
        </button>
      </form>
      <div className="auth-switch">
        Already a member? <Link href="/login">Login</Link>
      </div>
    </section>
  );
}
