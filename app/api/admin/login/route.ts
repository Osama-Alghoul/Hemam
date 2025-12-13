import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const API_BASE = process.env.BASE_API_URL;
const BACKEND_API_URL = `${API_BASE}/api/admin/login`;
const COOKIE_NAME = "admin_auth_token";
const TOKEN_MAX_AGE = 60 * 60 * 24;

/**
 * @route   POST /api/auth/login
 * @desc    Proxies login request to backend and sets HttpOnly cookie
 * @access  Public (Client-side access)
 */
export async function POST(request: Request) {
  try {
    const credentials = await request.json();

    // 1. Call the external backend API
    const backendResponse = await fetch(BACKEND_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    const data = await backendResponse.json();

    if (!backendResponse.ok) {
      return NextResponse.json(data, { status: backendResponse.status });
    }

    const { token, user } = data;

    (
      await
      cookies()
    ).set(COOKIE_NAME, token, {
      httpOnly: true, // Prevent client-side access
      secure: process.env.NODE_ENV === "production", // Use 'secure' in production
      sameSite: "strict", // Protects against CSRF
      maxAge: TOKEN_MAX_AGE, // Set expiration
      path: "/",
    });

    return NextResponse.json(
      {
        status: "success",
        user: user,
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
