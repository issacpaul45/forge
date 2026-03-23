import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_ROUTES = ["/login", "/register"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes
  if (
    pathname === "/" ||
    pathname === "/logo.png" ||
    pathname.startsWith("/opportunities") ||
    PUBLIC_ROUTES.some(r => pathname.startsWith(r))
  ) {
    return NextResponse.next();
  }

  // Check for JWT token in cookie or header
  // Since we use localStorage (client-side), we rely on a cookie mirror
  const token = request.cookies.get("sgcc_token")?.value;

  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|login|register).*)",
  ],
};
