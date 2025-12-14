import { NextResponse } from "next/server";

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
    });

    const data = await backendResponse.json();

    if (!backendResponse.ok) {
      return NextResponse.json(data, { status: backendResponse.status });
    }

    return NextResponse.json(
      {
        status: "success",
        user: data.user,
        token: data.token,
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
