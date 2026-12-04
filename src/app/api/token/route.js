import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import jwt from "jsonwebtoken";

export const runtime = "nodejs";

export async function GET() {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user?.email) {
      return NextResponse.json({ message: "Please sign in." }, { status: 401 });
    }
    const token = jwt.sign(
      { email: session.user.email, name: session.user.name || "" },
      process.env.APP_JWT_SECRET,
      { expiresIn: "15m", issuer: "togetherwe-client", audience: "togetherwe-api" }
    );
    return NextResponse.json({ token });
  } catch {
    return NextResponse.json({ message: "Unable to issue access token." }, { status: 500 });
  }
}
