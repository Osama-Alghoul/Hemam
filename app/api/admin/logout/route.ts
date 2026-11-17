import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ACADEMY_TOKEN_COOKIE,
  ACADEMY_USER_COOKIE,
  SITE_TOKEN_COOKIE,
  expiredCookieOptions,
} from "@/lib/session-cookies";

const BASE_URL = process.env.BASE_API_URL;

/** Signs out of the site and, with SSO on, of the academy too. */
export async function POST() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SITE_TOKEN_COOKIE)?.value;

    if (token) {
      // Revoke the token itself, not just the cookie (best-effort).
      try {
        await fetch(`${BASE_URL}/api/admin/logout`, {
          method: "POST",
          headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
          cache: "no-store",
          signal: AbortSignal.timeout(5000),
        });
      } catch {
        // The cookie is cleared anyway.
      }
    }

    cookieStore.set(SITE_TOKEN_COOKIE, "", expiredCookieOptions());
    cookieStore.set(ACADEMY_TOKEN_COOKIE, "", expiredCookieOptions());
    cookieStore.set(ACADEMY_USER_COOKIE, "", expiredCookieOptions());

    return NextResponse.json(
      { message: "تم تسجيل الخروج بنجاح" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error logging out:", error.message);

    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
}
