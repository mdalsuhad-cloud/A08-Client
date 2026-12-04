"use client";
import Link from "next/link";
import { useState } from "react";
import { signIn } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [busy, setBusy] = useState(false),
    router = useRouter();
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const result = await signIn.email({ email, password });
      if (result.error) throw new Error(result.error.message);
      toast.success("Welcome back!");
      router.push("/");
      router.refresh();
    } catch (e) {
      toast.error(e.message || "Login failed.");
    } finally {
      setBusy(false);
    }
  }
  async function google() {
    try {
      await signIn.social({ provider: "google", callbackURL: "/" });
    } catch (e) {
      toast.error(e.message || "Google sign-in failed.");
    }
  }
  return (
    <section className="auth-shell">
      <div className="eyebrow">WELCOME BACK</div>
      <h1>Good to see you.</h1>
      <p>Sign in and find your next way to make a difference.</p>
      <form onSubmit={submit}>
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
          <label>Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your password"
          />
        </div>
        <button
          className="btn btn-primary"
          style={{ width: "100%" }}
          disabled={busy}
        >
          {busy ? "Signing in..." : "Login"}
        </button>
      </form>
      <button
        className="btn btn-outline"
        style={{ width: "100%", marginTop: 12 }}
        onClick={google}
      >
        Continue with Google
      </button>
      <div className="auth-switch">
        New to TogetherWe? <Link href="/register">Create an account</Link>
      </div>
    </section>
  );
}
