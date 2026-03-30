import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const API_BASE = process.env.BASE_API_URL;
const BACKEND_API_URL = `${API_BASE}/api/admin/contacts`;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");

    const url = status
      ? `${BACKEND_API_URL}?status=${status}`
      : BACKEND_API_URL;

    const backendResponse = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Cookie: token ? `admin_token=${token.value}` : "",
      },
      cache: "no-store",
    });

    if (!backendResponse.ok) {
      if (backendResponse.status === 401) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
      }
      const errorData = await backendResponse.json().catch(() => ({}));
      return NextResponse.json(
        { message: "Failed to fetch contacts", ...errorData },
        { status: backendResponse.status }
      );
    }

    const data = await backendResponse.json();

    return NextResponse.json(data, {
      status: 200,
    });
  } catch (error: any) {
    console.error("GET CONTACTS ERROR:", error.message);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}
