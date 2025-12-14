import { NextResponse } from "next/server";

const BASE_URL = process.env.BASE_API_URL;

export async function POST(request: Request) {
  try {
    const token = localStorage.getItem("admin_token");
    const response = await fetch(`${BASE_URL}/api/admin/logout`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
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
