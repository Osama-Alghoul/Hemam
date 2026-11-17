import { cookieDomain } from "./session-cookies";

/**
 * Server-side call to the academy API (hemam-academy-api) for cross-site
 * login. SSO is on only when both `ACADEMY_API_URL` (e.g.
 * https://academy-api.rowwadhimam.org) and `COOKIE_DOMAIN` are set.
 */
function academyApiUrl(): string | null {
  if (!cookieDomain()) {
    return null;
  }
  return process.env.ACADEMY_API_URL?.replace(/\/+$/, "") || null;
}

/**
 * Trades a fresh site admin token for an academy token. Null when the
 * account isn't linked on both sides, or the academy is unreachable - SSO is
 * best-effort and never blocks the site login.
 */
export async function exchangeForAcademyToken(
  siteToken: string,
): Promise<string | null> {
  const base = academyApiUrl();
  if (!base) {
    return null;
  }
  try {
    const res = await fetch(`${base}/api/v1/auth/sso/exchange`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ site_token: siteToken }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      return null;
    }
    const data: { data?: { access_token?: unknown } } = await res.json();
    const token = data.data?.access_token;
    return typeof token === "string" && token ? token : null;
  } catch (err) {
    console.error("SSO exchange with the academy failed:", err);
    return null;
  }
}
