import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const BASE_URL = process.env.BASE_API_URL;

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json({ error: "ID not provided" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");

    const response = await fetch(
      `${BASE_URL}/api/admin/annual-programs/${id}`,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Cookie: token ? `admin_token=${token.value}` : "",
        },
        cache: "no-store",
        credentials: "include",
      },
    );

    if (!response.ok) {
      return NextResponse.json(
        { message: "Failed to fetch annual program" },
        { status: response.status },
      );
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching annual program:", error.message);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json({ error: "ID not provided" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");
    const formData = await request.formData();

    const response = await fetch(
      `${BASE_URL}/api/admin/annual-programs/${id}`,
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          Cookie: token ? `admin_token=${token.value}` : "",
        },
        body: formData,
        credentials: "include",
      },
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { message: "Failed to update annual program", ...errorData },
        { status: response.status },
      );
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("Error updating annual program:", error.message);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json({ error: "ID not provided" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");

    const response = await fetch(
      `${BASE_URL}/api/admin/annual-programs/${id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Cookie: token ? `admin_token=${token.value}` : "",
        },
        credentials: "include",
      },
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Laravel Delete Error:", errorText);
      return NextResponse.json(
        { message: "Failed to delete annual program", details: errorText },
        { status: response.status },
      );
    }

    const data = await response.json();
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("Error deleting annual program:", error.message);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
