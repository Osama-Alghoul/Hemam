import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const adminToken = request.cookies.get('admin_token')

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
