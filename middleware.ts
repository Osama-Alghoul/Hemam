import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SITE_TOKEN_COOKIE, moveHostOnlyCookies } from "@/lib/session-cookies";

export function middleware(request: NextRequest) {
  const response = route(request);
  // Cross-site login: move an old host-only admin_token to the shared
  // domain scope, once per browser (see lib/session-cookies.ts).
  moveHostOnlyCookies(request, response, [
    { name: SITE_TOKEN_COOKIE, httpOnly: true },
  ]);
  return response;
}

function route(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl
  const adminToken = request.cookies.get(SITE_TOKEN_COOKIE)

  // Check if the path is in the admin section
  if (pathname.startsWith('/admin')) {
    // If it's not the login page and there's no admin token, redirect to login
    if (pathname !== '/admin/login' && !adminToken) {
      const loginUrl = new URL('/admin/login', request.url)
      // Store the original destination to redirect back after login if needed
      // loginUrl.searchParams.set('callbackUrl', pathname) 
      return NextResponse.redirect(loginUrl)
    }

    // If it's the login page and there IS an admin token, redirect to dashboard
    if (pathname === '/admin/login' && adminToken) {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
