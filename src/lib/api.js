
const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "development"
    ? "http://localhost:5000"
    : "");

async function getAppToken() {
  const response = await fetch("/api/token", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Please sign in to continue.");
  }

  const data = await response.json();

  if (!data.token) {
    throw new Error("Authentication token not found.");
  }

  return data.token;
}

export async function api(path, options = {}) {
  if (!API_URL) {
    throw new Error("Backend API URL is missing. Check Vercel environment variables.");
  }

  const { auth, headers: customHeaders, ...fetchOptions } = options;

  const headers = {
    "Content-Type": "application/json",
    ...customHeaders,
  };

  if (auth) {
    const token = await getAppToken();
    headers.Authorization = `Bearer ${token}`;
  }

  const endpoint = `${API_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;

  let response;

  try {
    response = await fetch(endpoint, {
      ...fetchOptions,
      headers,
      cache: "no-store",
    });
  } catch (error) {
    console.error("API Network Error:", error);
    throw new Error("Cannot connect to backend server. Check API URL and CORS.");
  }

  const text = await response.text();

  let data = {};

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { message: text || "Invalid server response." };
  }

  if (!response.ok) {
    console.error("API Error:", {
      endpoint,
      status: response.status,
      response: data,
    });

    throw new Error(
      data.message || `API Error: ${response.status} ${response.statusText}`
    );
  }

  return data;
}
