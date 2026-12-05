import type { Metadata, Viewport } from "next";
import { birthdayContent } from "@/data/birthday-content";
import "./globals.css";

export const metadata: Metadata = {
  title: birthdayContent.siteTitle,
  description: birthdayContent.siteDescription,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#E9DFF7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Load only required Google Font weights for the single-page App Router layout */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Playfair+Display:wght@500;600;700&family=Poppins:wght@300;400;500;600&display=swap"
        />
      </head>
      <body className="min-h-screen overflow-x-clip bg-[var(--pearl)] text-[var(--ink-primary)] font-[family-name:var(--font-body)] selection:bg-[var(--lavender)]/40 selection:text-[var(--ink-primary)]">
        {children}
      </body>
    </html>
  );
}
