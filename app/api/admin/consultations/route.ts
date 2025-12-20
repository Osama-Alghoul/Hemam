import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const BASE_URL = process.env.BASE_API_URL;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");

    const url = status
      ? `${BASE_URL}/api/admin/consultations?status=${status}`
      : `${BASE_URL}/api/admin/consultations`;

    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        Cookie: token ? `admin_token=${token.value}` : "",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching consultations:", error.message);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
