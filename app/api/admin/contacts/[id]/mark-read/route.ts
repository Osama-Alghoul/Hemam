import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const BASE_URL = process.env.BASE_API_URL;

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json({ error: "ID not provided" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");

    const response = await fetch(
      `${BASE_URL}/api/admin/contacts/${id}/mark-read`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Cookie: token ? `admin_token=${token.value}` : "",
        },
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { message: "Failed to mark contact as read" },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("Error marking contact as read:", error.message);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
