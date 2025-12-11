import { NextResponse } from "next/server";
const BASE_URL = process.env.BASE_API_URL;

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params; // ← هنا المشكلة كانت

  if (!id) {
    return NextResponse.json({ error: "ID not provided" }, { status: 400 });
  }

  const apiRes = await fetch(`${BASE_URL}/api/v1/camps/${id}`);

  if (!apiRes.ok) {
    return NextResponse.json(
      { error: "Failed to fetch camp" },
      { status: apiRes.status }
    );
  }

  const data = await apiRes.json();
  return NextResponse.json(data);
}
