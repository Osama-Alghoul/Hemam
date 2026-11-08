import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
// @ts-expect-error Next.js processes global CSS imports at build time.
import "./globals.css";
import ToasterProvider from "@/components/ToasterProvider";
import { EditModeProvider } from "@/components/editable/edit-mode-provider";
import { getIsAdmin, getSavedText } from "@/lib/page-content";
import { HERO_BACKGROUND_DEFAULT } from "@/components/HomePage/hero";

const cairo = Cairo({ subsets: ["arabic", "latin"] });
const baseUrl = process.env.NEXT_PUBLIC_API || "";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    template: "%s",
    default: "رواد الهمم",
  },
  description: "مركز همم لتطوير الشباب والبرامج التعليمية",
  keywords: [
    "همم",
    "مركز همم",
    "مركز همم القدس",
    "مركز تربوي في القدس",
    "مركز تربوي",
    "مركز تربوي Jerusalem",
    "رواد الهمم",
    "مركز رواد الهمم",
  ],
  applicationName: "Himam - همم",
  authors: [{ name: "Himam - همم" }],
  creator: "Himam - همم",
  publisher: "Himam - همم",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: "Himam - همم",
    title: "Himam - همم",
    description: "مركز همم لتطوير الشباب والبرامج التعليمية",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Only a logged-in admin gets the in-place editor (and its JS).
  const [isAdmin, heroBackground] = await Promise.all([
    getIsAdmin(),
    getSavedText("home.hero.background"),
  ]);

  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          rel="preload"
          href={heroBackground ?? HERO_BACKGROUND_DEFAULT}
          as="image"
          fetchPriority="high"
        />
      </head>
      <body className={`${cairo.className} font-sans antialiased`}>
        <main>
          <ToasterProvider />
          {isAdmin ? <EditModeProvider>{children}</EditModeProvider> : children}
        </main>
        <Analytics />
      </body>
    </html>
  );
}
