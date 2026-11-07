import { NextResponse } from "next/server";
const BASE_URL = process.env.BASE_API_URL;

export async function POST(request: Request) {
  try {
    const requestBody = await request.json();
    
    const response = await fetch(`${BASE_URL}/api/v1/consultations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Pass the visitor's IP so Laravel rate-limits per visitor, not per Vercel server.
        "X-Forwarded-For": request.headers.get("x-forwarded-for") ?? "",
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
        
      const errorData = await response.json();
      return NextResponse.json(errorData, { status: response.status });
    }

    const successData = await response.json();

    return NextResponse.json(successData, { status: 200 });
  } catch (error: any) {
    console.error("Error in contact form submission handler:", error.message);

    return NextResponse.json(
      { success: false, message: "Internal Server Error during processing." },
      { status: 500 }
    );
  }
}
