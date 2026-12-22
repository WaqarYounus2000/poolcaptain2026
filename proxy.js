
import { NextResponse } from "next/server";

// -----------------------------------------
// JWT PAYLOAD PARSER
// -----------------------------------------

function parseJwt(token) {
  try {
    const base64Payload = token.split(".")[1];

    if (!base64Payload) {
      return null;
    }

    const normalized = base64Payload
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const padded = normalized.padEnd(
      Math.ceil(normalized.length / 4) * 4,
      "="
    );

    return JSON.parse(atob(padded));

  } catch {
    return null;
  }
}

// -----------------------------------------
// DASHBOARD AUTHENTICATION
// -----------------------------------------

export function proxy(request) {
  const { pathname } = request.nextUrl;

  // ---------------------------------------
  // PUBLIC WEBSITE
  // ---------------------------------------

  // All public pages remain accessible.
  // Only dashboard routes require authentication.

  if (!pathname.startsWith("/dashboard")) {
    return NextResponse.next();
  }

  // ---------------------------------------
  // GET AUTH TOKEN
  // ---------------------------------------

  const token = request.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  // ---------------------------------------
  // DECODE TOKEN
  // ---------------------------------------

  const decoded = parseJwt(token);

  if (
    !decoded ||
    typeof decoded.exp !== "number"
  ) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  // ---------------------------------------
  // CHECK EXPIRATION
  // ---------------------------------------

  const currentTime = Math.floor(Date.now() / 1000);

  if (decoded.exp <= currentTime) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  // ---------------------------------------
  // AUTHORIZED
  // ---------------------------------------

  return NextResponse.next();
}

// -----------------------------------------
// MATCH DASHBOARD ONLY
// -----------------------------------------

export const config = {
  matcher: [
    "/dashboard/:path*",
  ],
};
