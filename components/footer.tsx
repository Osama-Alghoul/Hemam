import Image from "next/image";
import {
  Facebook,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { EditableText } from "@/components/editable/editable-text";
import { EditableLink } from "@/components/editable/editable-link";
import { EditableImage } from "@/components/editable/editable-image";
import { SITE_EMAIL_DEFAULT } from "@/components/HomePage/contact";

const quickLinkClass =
  "text-muted-foreground hover:text-primary transition-colors";
const socialClass =
  "text-muted-foreground hover:text-primary transition-colors";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-4">
              <EditableImage
                k="footer.logo"
                fallback="/images/himam-logo.png"
                label="شعار الفوتر"
                maxWidth={600}
              >
                {(src) => (
                  <Image
                    src={src}
                    alt="همم"
                    width={150}
                    height={75}
                    className="h-16 w-auto"
                  />
                )}
              </EditableImage>
            </div>
            <EditableText
              k="footer.about"
              as="p"
              className="text-muted-foreground leading-relaxed"
            >
              منظمة همم لتطوير الشباب وبناء جيل واعٍ من خلال البرامج التعليمية والمخيمات والمشاريع المتنوعة
            </EditableText>
          </div>

          {/* Quick Links */}
          <div>
            <EditableText
              k="footer.links_title"
              as="h3"
              className="font-bold text-lg mb-4"
            >
              روابط سريعة
            </EditableText>
            <ul className="space-y-2">
              <li>
                <EditableLink
                  k="footer.link_1"
                  label="برامجنا"
                  href="/programs"
                  className={quickLinkClass}
                />
              </li>
              <li>
                <EditableLink
                  k="footer.link_2"
                  label="انضم كمدرب"
                  href="/join"
                  className={quickLinkClass}
                />
              </li>
              <li>
                <EditableLink
                  k="footer.link_3"
                  label="آراء المشاركين"
                  href="/reviews"
                  className={quickLinkClass}
                />
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <EditableText
              k="footer.contact_title"
              as="h3"
              className="font-bold text-lg mb-4"
            >
              تواصل معنا
            </EditableText>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <EditableText k="site.phone" as="span">
                  +972524809090
                </EditableText>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <EditableText k="site.email" as="span">
                  {SITE_EMAIL_DEFAULT}
                </EditableText>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 mt-1" />
                <EditableText k="site.address" as="span">
                  القدس، فلسطين
                </EditableText>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <EditableText
            k="footer.copyright"
            as="p"
            className="text-muted-foreground text-sm"
          >
            © 2025 مركز همم - جميع الحقوق محفوظة
          </EditableText>
          <div className="flex items-center gap-4">
            <EditableLink
              k="footer.social.facebook"
              href="https://www.facebook.com/rowwad.himam"
              hideLabel
              ariaLabel="Facebook"
              className={socialClass}
            >
              <Facebook className="h-5 w-5" />
            </EditableLink>
            <EditableLink
              k="footer.social.instagram"
              href="https://www.instagram.com/rowwad.himam/"
              hideLabel
              ariaLabel="Instagram"
              className={socialClass}
            >
              <Instagram className="h-5 w-5" />
            </EditableLink>
            <EditableLink
              k="footer.social.youtube"
              href="https://www.youtube.com/channel/UC951WVOa09tYJCAQ31CbqSQ"
              hideLabel
              ariaLabel="Youtube"
              className={socialClass}
            >
              <Youtube className="h-5 w-5" />
            </EditableLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
