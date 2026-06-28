import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { company } from "@/lib/content";

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

const siteUrl = "https://aswaralameed.ly";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: company.nameAr,
    template: `%s | ${company.nameArShort}`,
  },
  description:
    "شركة ليبية متخصصة في المقاولات العامة والاستثمار العقاري، وتنفيذ الإنشاءات والمباني وأعمال البنية التحتية وإدارة المشاريع وفق أعلى معايير الجودة.",
  keywords: [
    "المقاولات العامة",
    "الاستثمار العقاري",
    "الإنشاءات",
    "المباني",
    "البنية التحتية",
    "تنفيذ المشاريع",
    "إدارة المشاريع",
    "ليبيا",
    "أسوار العميد",
    "شركة مقاولات ليبية",
  ],
  authors: [{ name: company.nameAr }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ar_LY",
    url: siteUrl,
    siteName: company.nameAr,
    title: company.nameAr,
    description: "شركة ليبية متخصصة في المقاولات العامة والاستثمار العقاري.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "construction",
};

export const viewport: Viewport = {
  themeColor: "#0a1c2e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={plexArabic.variable}>
      <body className="font-sans antialiased">
        <a
          href="#home"
          className="sr-only rounded-md bg-navy-900 px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100]"
        >
          تخطّي إلى المحتوى الرئيسي
        </a>
        {children}
      </body>
    </html>
  );
}
