import { NextRequest, NextResponse } from "next/server";
import { STUDIO_COOKIE, getStudioCredentials, verifyStudioToken } from "@/lib/studio-auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith("/studio")) {
    return NextResponse.next();
  }

  const credentials = getStudioCredentials();
  if (!credentials) {
    return NextResponse.next();
  }

  const isAuthed = await verifyStudioToken(
    request.cookies.get(STUDIO_COOKIE)?.value,
    credentials,
  );

  if (pathname.startsWith("/studio/login")) {
    if (isAuthed) {
      const url = request.nextUrl.clone();
      url.pathname = "/studio";
      url.search = "";
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  if (isAuthed) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/studio/login";
  url.search = "";
  url.searchParams.set("from", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/studio/:path*"],
};
