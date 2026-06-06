import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

const BASE_URL = process.env.BASE_API_URL;

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");
    if (!token)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const incomingFormData = await request.formData();
    const backendFormData = new FormData();

    // 🟢 FIX 2: Re-bundle keys perfectly to preserve the 'images[0]', 'images[1]' layout
    for (const [key, value] of incomingFormData.entries()) {
      backendFormData.append(key, value);
    }

    const response = await fetch(`${BASE_URL}/api/admin/map-locations/${id}`, {
      method: "POST", // Standard multi-part wrapper POST
      headers: {
        Accept: "application/json",
        Cookie: `admin_token=${token.value}`,
      },
      body: backendFormData,
    });

    const data = await response.json().catch(() => ({}));
    return NextResponse.json(data, { status: response.status });
  } catch (error: any) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// 🗑️ DELETE: Remove a complete location entry
export async function DELETE({ params }: { params: Promise<{ id: string }> }) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");
    if (!token)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { id } = await params;

    const response = await fetch(`${BASE_URL}/api/admin/map-locations/${id}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        Cookie: `admin_token=${token.value}`,
      },
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("DELETE Location Error:", error.message);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
