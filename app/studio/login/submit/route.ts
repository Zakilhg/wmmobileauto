import { NextRequest, NextResponse } from "next/server";
import {
  STUDIO_COOKIE,
  STUDIO_SESSION_MAX_AGE,
  createStudioToken,
  getStudioCredentials,
  safeEqual,
} from "@/lib/studio-auth";

function safeRedirectPath(path: string) {
  // Only allow same-site studio paths (no protocol-relative or encoded tricks).
  if (/^\/studio(\/[\w\-/]*)?$/.test(path)) {
    return path;
  }
  return "/studio";
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const username = String(formData.get("username") || "");
  const password = String(formData.get("password") || "");
  const from = safeRedirectPath(String(formData.get("from") || "/studio"));

  const credentials = getStudioCredentials();
  if (!credentials) {
    return NextResponse.redirect(new URL("/studio", request.url), 303);
  }

  const userOk = safeEqual(username, credentials.username);
  const passOk = safeEqual(password, credentials.password);

  if (!userOk || !passOk) {
    const url = new URL("/studio/login", request.url);
    url.searchParams.set("error", "1");
    url.searchParams.set("from", from);
    return NextResponse.redirect(url, 303);
  }

  const response = NextResponse.redirect(new URL(from, request.url), 303);
  response.cookies.set({
    name: STUDIO_COOKIE,
    value: await createStudioToken(credentials),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/studio",
    maxAge: STUDIO_SESSION_MAX_AGE,
  });
  // Clear the legacy cookie that stored credentials in plain text.
  response.cookies.set({ name: "studio_auth", value: "", path: "/studio", maxAge: 0 });
  return response;
}
