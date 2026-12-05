
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container section">
      <div className="empty-state">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>
          Sorry, the page you are looking for
          does not exist or has been moved.
        </p>

        <Link href="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
