import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${profile.fullName} | ${profile.headline}`,
  description: profile.metaDescription,
  authors: [{ name: profile.fullName, url: profile.websiteUrl }],
  keywords: profile.seoKeywords,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: `${profile.fullName} — ${profile.headline}`,
    description: profile.tagline,
    url: profile.websiteUrl,
    siteName: `${profile.fullName} Portfolio`,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased selection:bg-terracotta-100 selection:text-terracotta-700 min-h-screen relative font-sans text-charcoal-900">
        <div className="fixed inset-0 pointer-events-none studio-vignette z-10" />
        <div className="relative z-20">{children}</div>
      </body>
    </html>
  );
}
