import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const BASE_URL = process.env.BASE_API_URL;

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token");

    const contentType = request.headers.get("content-type") || "";

    const response = await fetch(
      `${BASE_URL}/api/admin/khawatir/posts/${id}/images`,
      {
        method: "POST",
        headers: {
          "Content-Type": contentType,
          Accept: "application/json",
          Cookie: token ? `admin_token=${token.value}` : "",
        },
        body: request.body,
        // @ts-ignore
        duplex: "half",
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("Error adding post images:", error.message);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
