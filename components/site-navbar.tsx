import { getPageContent } from "@/lib/page-content";
import { EditableImage } from "./editable/editable-image";
import { isLinkValue } from "./editable/values";
import Logo from "./ui/logo";
import { Navbar } from "./navbar";
import { DEFAULT_NAV_ITEMS, type NavItem } from "./header/nav-items";

/** The navbar with the admin's saved labels, links and logo. */
export async function SiteNavbar() {
  const content = await getPageContent();

  const items: NavItem[] = DEFAULT_NAV_ITEMS.map((item) => {
    const saved = content[item.k];
    const fallback = { label: item.label, url: item.href };
    return isLinkValue(saved)
      ? { k: item.k, label: saved.label, href: saved.url, fallback, hasSaved: true }
      : { k: item.k, label: item.label, href: item.href, fallback, hasSaved: false };
  });

  return (
    <Navbar
      items={items}
      logo={
        <EditableImage
          k="site.logo"
          fallback="/logo.png"
          label="شعار الموقع"
          maxWidth={400}
        >
          {(src) => <Logo src={src} />}
        </EditableImage>
      }
    />
  );
}
