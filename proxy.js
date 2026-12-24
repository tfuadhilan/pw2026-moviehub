import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Cek awal: tanpa cookie sesi, halaman di matcher dialihkan ke /login.
// Cek role yang sebenarnya tetap di server (lib/session.js).
export function proxy(request) {
  if (!getSessionCookie(request)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/profil/:path*", "/watchlist/:path*"],
};