import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <Image
              src="/images/himam-logo.png"
              alt="همم"
              width={150}
              height={75}
              className="h-16 w-auto mb-4"
            />
            <p className="text-muted-foreground leading-relaxed">
              منظمة همم لتطوير الشباب وبناء جيل واعٍ من خلال البرامج التعليمية
              والمخيمات والمشاريع المتنوعة
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/programs"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  برامجنا
                </Link>
              </li>
              <li>
                <Link
                  href="/camps"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  المخيمات
                </Link>
              </li>
              <li>
                <Link
                  href="/join"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  انضم كمدرب
                </Link>
              </li>
              <li>
                <Link
                  href="/reviews"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  آراء المشاركين
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">تواصل معنا</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+972524809090</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>rowadhimam@gmail.com</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 mt-1" />
                <span>القدس، فلسطين</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © 2025 همم - جميع الحقوق محفوظة
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/rowwad.himam"
              target="_blank"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Facebook"
              title="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/rowwad.himam/"
              target="_blank"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
              title="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://www.youtube.com/channel/UC951WVOa09tYJCAQ31CbqSQ"
              target="_blank"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Youtube"
              title="Youtube"
            >
              <Youtube className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
