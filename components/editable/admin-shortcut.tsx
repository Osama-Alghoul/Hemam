import { getIsAdmin } from "@/lib/page-content";
import { DashboardShortcut } from "./dashboard-shortcut";

/** Server wrapper: renders the dashboard shortcut for a logged-in admin only. */
export async function AdminShortcut(props: {
  href: string;
  label: string;
  variant?: "floating" | "inline";
}) {
  if (!(await getIsAdmin())) return null;
  return <DashboardShortcut {...props} />;
}
