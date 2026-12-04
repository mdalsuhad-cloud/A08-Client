const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getAppToken() {
  const response = await fetch("/api/token", { cache: "no-store" });
  if (!response.ok) throw new Error("Please sign in to continue.");
  const data = await response.json();
  return data.token;
}

export async function api(path, options = {}) {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (options.auth) headers.Authorization = `Bearer ${await getAppToken()}`;
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store"
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Something went wrong.");
  return data;
}
