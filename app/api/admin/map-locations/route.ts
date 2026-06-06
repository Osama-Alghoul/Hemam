import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

const BASE_URL = process.env.BASE_API_URL;

// Reusable header helper matching your working config
async function getAuthHeaders() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token");

  if (!token) return null;

  return {
    Accept: "application/json",
    Cookie: `admin_token=${token.value}`,
  };
}

// 🏢 GET: Fetch all admin map locations
export async function GET() {
  try {
    const headers = await getAuthHeaders();
    if (!headers) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const response = await fetch(`${BASE_URL}/api/admin/map-locations`, {
      method: "GET",
      headers,
      cache: "no-store",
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
    console.error("GET Locations Error:", error.message);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");
    if (!token)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const incomingFormData = await request.formData();
    const backendFormData = new FormData();

    // 🟢 Loop through all entries to safely preserve multi-file array keys (images[])
    for (const [key, value] of incomingFormData.entries()) {
      backendFormData.append(key, value);
    }

    const response = await fetch(`${BASE_URL}/api/admin/map-locations`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Cookie: `admin_token=${token.value}`,
        // Note: Do NOT set Content-Type header here.
        // Leaving it blank allows the runtime to set the exact multipart boundary automatically.
      },
      body: backendFormData,
    });

    const data = await response.json().catch(() => ({}));
    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    console.error("POST Location Refactor Error:", error.message);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
