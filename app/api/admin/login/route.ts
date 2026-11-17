import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { exchangeForAcademyToken } from "@/lib/academy-sso";
import {
  ACADEMY_TOKEN_COOKIE,
  ACADEMY_USER_COOKIE,
  SITE_TOKEN_COOKIE,
  expiredCookieOptions,
  sessionCookieOptions,
} from "@/lib/session-cookies";

const API_BASE = process.env.BASE_API_URL;
const BACKEND_API_URL = `${API_BASE}/api/admin/login`;

export async function POST(request: Request) {
  try {
    const credentials = await request.json();

    const backendResponse = await fetch(BACKEND_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
      credentials: "include",
    });

    const setCookieHeader = backendResponse.headers.get("Set-Cookie");

    if (!backendResponse.ok) {
      const data = await backendResponse.json();
      return NextResponse.json(data, { status: backendResponse.status });
    }

    let tokenValue = null;
    if (setCookieHeader) {
      const match = setCookieHeader.match(/admin_token=([^;]+)/i);
      if (match && match[1]) {
        tokenValue = match[1];
      }
    }

    if (!tokenValue) {
      console.error(
        "Backend login succeeded but did not provide the admin_token in Set-Cookie."
      );
    }

    const data = await backendResponse.json();

    if (tokenValue) {
      const siteToken = decodeURIComponent(tokenValue);
      const cookiestore = await cookies();
      cookiestore.set(
        SITE_TOKEN_COOKIE,
        siteToken,
        sessionCookieOptions({ httpOnly: true }),
      );

      // Cross-site login: a linked account is signed into the academy too.
      // An unlinked one leaves any academy session as it is.
      const academyToken = await exchangeForAcademyToken(siteToken);
      if (academyToken) {
        cookiestore.set(
          ACADEMY_TOKEN_COOKIE,
          academyToken,
          sessionCookieOptions({ httpOnly: true }),
        );
        // The academy refetches its cached user for the new token.
        cookiestore.set(ACADEMY_USER_COOKIE, "", expiredCookieOptions());
      }
    }

    return NextResponse.json(
      {
        status: "success",
        user: data.user,
        message: "تم تسجيل الدخول بنجاح",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error during secure login proxy:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
