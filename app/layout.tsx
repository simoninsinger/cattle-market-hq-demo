import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cattle Market HQ — Fractional ownership for elite US seedstock",
  description:
    "The first regulated marketplace for fractional ownership of elite breeding cattle. Three-number pricing on every listing. 12-month lockup. Quarterly liquidity windows.",
  openGraph: {
    title: "Cattle Market HQ",
    description: "Fractional ownership for elite US seedstock breeding cattle.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Nav />
        <main className="min-h-[calc(100vh-68px)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
