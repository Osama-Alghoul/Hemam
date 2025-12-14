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
