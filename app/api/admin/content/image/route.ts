import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { revalidateTag } from "next/cache";
import { PAGE_CONTENT_TAG } from "@/lib/page-content";

const BASE_URL = process.env.BASE_API_URL || process.env.NEXT_PUBLIC_API || "";

/** Proxies an in-place image upload ({key, image}) to the backend. */
export async function POST(request: Request) {
  const token = (await cookies()).get("admin_token");
  if (!token) {
    return NextResponse.json(
      { message: "انتهت الجلسة، سجّل الدخول من جديد." },
      { status: 401 },
    );
  }

  try {
    const formData = await request.formData();

    const response = await fetch(`${BASE_URL}/api/admin/content/image`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Cookie: `admin_token=${token.value}`,
      },
      body: formData,
      cache: "no-store",
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return NextResponse.json(
        {
          message:
            response.status === 401
              ? "انتهت الجلسة، سجّل الدخول من جديد."
              : data?.message || "تعذّر رفع الصورة.",
          errors: data?.errors,
        },
        { status: response.status },
      );
    }

    // Expire the shared content cache right away (not stale-while-revalidate).
    revalidateTag(PAGE_CONTENT_TAG, { expire: 0 });
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error uploading content image:", error);
    return NextResponse.json(
      { message: "تعذّر الاتصال بالخادم، حاول مرة أخرى." },
      { status: 500 },
    );
  }
}
