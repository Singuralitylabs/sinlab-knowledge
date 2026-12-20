import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { getSite } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const site = getSite();
  return {
    // Resolves relative canonical / Open Graph URLs against the production domain.
    metadataBase: new URL(site.siteUrl),
    title: { default: site.title, template: `%s — ${site.title}` },
    description: site.description,
    openGraph: {
      type: "website",
      siteName: site.title,
      title: site.title,
      description: site.description,
      locale: "ja_JP",
    },
    twitter: { card: "summary_large_image" },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = getSite();
  return (
    <html lang="ja" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        <Header
          siteTitle={site.title}
          navigation={site.navigation}
          joinUrl={site.membership.joinUrl}
        />
        <div className="flex-1">{children}</div>
        <Footer
          siteTitle={site.title}
          description={site.description}
          links={site.footer.links}
          copyright={site.footer.copyright}
        />
        <Analytics />
      </body>
    </html>
  );
}
