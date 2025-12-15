import { NextResponse } from "next/server";
const BASE_URL = process.env.BASE_API_URL;

export async function GET(request: Request) {
  try {
    const response = await fetch(`${BASE_URL}/api/admin/annual-programs`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${request.headers.get("Authorization")}`,
      },
      cache: "force-cache",
    });

    if (!response.ok) {
      throw new Error(`API failed with status: ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching data from college API:", error.message);

    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let body;
    let headers: Record<string, string> = {
      Authorization: `Bearer ${request.headers.get("Authorization")}`,
    };

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      body = formData;
      // Do not set Content-Type for FormData, fetch will do it with boundary
    } else {
      body = JSON.stringify(await request.json());
      headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${BASE_URL}/api/admin/annual-programs`, {
      method: "POST",
      headers,
      body,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { message: "API Error", ...errorData },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 201 });
  } catch (error: any) {
    console.error("Error creating annual program:", error.message);
    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
}
