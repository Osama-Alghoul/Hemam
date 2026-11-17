"use server";

import { cookies } from "next/headers";
import { ACADEMY_TOKEN_COOKIE } from "@/lib/session-cookies";

export async function checkAdminAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token");
  return !!token;
}

/**
 * Cross-site login: the academy dashboard's URL when this browser is signed
 * into the academy too (see lib/session-cookies.ts), else null.
 */
export async function getAcademyDashboardUrl(): Promise<string | null> {
  const cookieStore = await cookies();
  if (!cookieStore.has(ACADEMY_TOKEN_COOKIE)) {
    return null;
  }
  return process.env.ACADEMY_URL || null;
}
