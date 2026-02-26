import { auth } from "@/auth";
import { NextResponse } from "next/server";

/**
 * Routes that do not require authentication.
 * All other routes are protected by default.
 */
const publicRoutes = ["/", "/auth/signin", "/auth/signup"];

/**
 * Route prefixes that do not require authentication.
 * Any route starting with one of these prefixes is considered public.
 */
const publicPrefixes = [
  "/api/auth", // NextAuth API routes
  "/admin", // Payload CMS admin panel
  "/api", // Payload CMS API routes
];

function isPublicRoute(pathname: string): boolean {
  if (publicRoutes.includes(pathname)) {
    return true;
  }

  return publicPrefixes.some((prefix) => pathname.startsWith(prefix));
}

export default auth((req) => {
  const { pathname } = req.nextUrl;

  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  if (!req.auth) {
    const signInUrl = new URL("/auth/signin", req.nextUrl.origin);
    signInUrl.searchParams.set("callbackUrl", req.nextUrl.href);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - Public assets (common image/font/media extensions)
     */
    "/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2|ttf|eot)$).*)",
  ],
};
