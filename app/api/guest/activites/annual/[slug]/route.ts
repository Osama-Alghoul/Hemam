import { NextResponse } from "next/server";
const BASE_URL = process.env.BASE_API_URL;

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!id) {
    return NextResponse.json({ error: "ID not provided" }, { status: 400 });
  }

  const apiRes = await fetch(`${BASE_URL}/api/v1/annual-programs/${id}`);

  if (!apiRes.ok) {
    return NextResponse.json(
      { error: "Failed to fetch annual program" },
      { status: apiRes.status }
    );
  }

  const data = await apiRes.json();
  return NextResponse.json(data);
}
