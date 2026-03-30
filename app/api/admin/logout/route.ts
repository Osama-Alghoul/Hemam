import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    cookieStore.set("admin_token", "", {
      httpOnly: true,
      expires: new Date(0),
      path: "/",
    });
    return NextResponse.json(
      { message: "تم تسجيل الخروج بنجاح" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error logging out:", error.message);

    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
}
