import { cachedPublicGet } from "@/lib/cached-public-proxy";

export function GET() {
  return cachedPublicGet("/api/v1/map-locations");
}
