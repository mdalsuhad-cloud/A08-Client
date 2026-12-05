
"use client";

import { createAuthClient } from "better-auth/react";

const authURL = process.env.NEXT_PUBLIC_AUTH_URL;

if (!authURL || !URL.canParse(authURL)) {
  throw new Error(
    "Invalid NEXT_PUBLIC_AUTH_URL. Check your environment variables."
  );
}

export const {
  signIn,
  signUp,
  signOut,
  useSession,
  updateUser,
} = createAuthClient({
  baseURL: authURL,
});
