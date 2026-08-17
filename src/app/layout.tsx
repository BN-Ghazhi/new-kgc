import type { Metadata } from "next";
import { Poppins, Dancing_Script } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ScrollToTop from "@/components/layout/ScrollToTop";
import CookieNotice from "@/components/layout/CookieNotice";
import { churchInfo } from "@/data/site";
import { organizationSchema } from "@/lib/structuredData";

// Poppins carries both display and body roles — see globals.css, where
// --font-display and --font-body both point at this one family.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dancingScript = Dancing_Script({
  variable: "--font-signature",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

const siteUrl = "https://www.kingdomgracechapel.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${churchInfo.name} | ${churchInfo.slogan}`,
    template: `%s | ${churchInfo.name}`,
  },
  description:
    "Kingdom Grace Chapel is committed to winning souls, transforming lives and raising responsible citizens and transformational ambassadors through the Gospel of Grace.",
  openGraph: {
    title: `${churchInfo.name} | ${churchInfo.slogan}`,
    description:
      "Kingdom Grace Chapel is committed to winning souls, transforming lives and raising responsible citizens and transformational ambassadors through the Gospel of Grace.",
    url: siteUrl,
    siteName: churchInfo.name,
    locale: "en_GH",
    type: "website",
    images: [
      {
        url: churchInfo.logo,
        width: 2612,
        height: 2612,
        alt: "Kingdom Grace Chapel official logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${churchInfo.name} | ${churchInfo.slogan}`,
    description: churchInfo.slogan,
    images: [churchInfo.logo],
  },
  icons: {
    // The official crest is detailed and loses legibility at favicon size,
    // so a simplified mark is used here instead. See README for details.
    icon: "/icons/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${dancingScript.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <AnnouncementBar />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <ScrollToTop />
        <CookieNotice />
      </body>
    </html>
  );
}
