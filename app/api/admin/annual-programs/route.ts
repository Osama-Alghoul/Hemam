import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const BASE_URL = process.env.BASE_API_URL;

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");

    const response = await fetch(`${BASE_URL}/api/admin/annual-programs`, {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Cookie: token ? `admin_token=${token.value}` : "",
      },
      cache: "no-store",
      credentials: "include",
    });

    if (!response.ok) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: response.status },
      );
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching admin annual-programs:", error.message);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");

    // Capture the original Content-Type header (which includes the boundary string)
    const contentType = request.headers.get("content-type") || "";

    const response = await fetch(
      `${process.env.BASE_API_URL}/api/admin/annual-programs`,
      {
        method: "POST",
        headers: {
          "Content-Type": contentType, // Must match what the browser sent
          Accept: "application/json",
          Cookie: token ? `admin_token=${token.value}` : "",
        },
        body: request.body, // Pass the raw body stream
        // @ts-ignore - Required for streaming in Node.js fetch
        duplex: "half",
        credentials: "include",
      },
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error("Backend Error:", data); // Check your terminal for this log!
      return NextResponse.json(data, { status: response.status });
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("Route Handler Error:", error.message);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
