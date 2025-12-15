import { NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!id) {
    return NextResponse.json({ error: "ID not provided" }, { status: 400 });
  }

  const apiRes = await fetch(`${BASE_URL}/api/admin/annual-programs/${id}`, {
    headers: {
      Authorization: `Bearer ${req.headers.get("Authorization")}`,
    },
  });

  if (!apiRes.ok) {
    return NextResponse.json(
      { error: "Failed to fetch annual program" },
      { status: apiRes.status }
    );
  }

  const data = await apiRes.json();
  return NextResponse.json(data);
}

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!id) {
    return NextResponse.json({ error: "ID not provided" }, { status: 400 });
  }

  const contentType = req.headers.get("content-type") || "";
  const authHeader = req.headers.get("Authorization");

  let fetchOptions: RequestInit = {
    headers: {
      Authorization: `Bearer ${authHeader}`,
    },
  };

  if (contentType.includes("multipart/form-data")) {
    fetchOptions.method = "POST"; // Backend should handle _method: PUT in formData
    fetchOptions.body = await req.formData();
  } else {
    fetchOptions.method = "PUT";
    fetchOptions.headers = {
      ...fetchOptions.headers,
      "Content-Type": "application/json",
    };
    fetchOptions.body = JSON.stringify(await req.json());
  }

  const apiRes = await fetch(
    `${BASE_URL}/api/admin/annual-programs/${id}`,
    fetchOptions
  );

  if (!apiRes.ok) {
    const errorData = await apiRes.json().catch(() => ({}));
    return NextResponse.json(
      { error: "Failed to update annual program", ...errorData },
      { status: apiRes.status }
    );
  }

  const data = await apiRes.json();
  return NextResponse.json(data);
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!id) {
    return NextResponse.json({ error: "ID not provided" }, { status: 400 });
  }

  const apiRes = await fetch(`${BASE_URL}/api/admin/annual-programs/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${req.headers.get("Authorization")}`,
    },
  });

  if (!apiRes.ok) {
    return NextResponse.json(
      { error: "Failed to delete annual program" },
      { status: apiRes.status }
    );
  }

  const data = await apiRes.json();
  return NextResponse.json(data);
}
