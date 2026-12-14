import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Script from "next/script";
export const metadata: Metadata = { title: "Bam Bam Hooks | Handmade crochet", description: "Handmade crochet bags, clothes and accessories. Every stitch tells a story." };
export const viewport: Viewport = { themeColor: "#FBF8F3" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&family=Marcellus&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet" />
      </head>
      <body className="flex min-h-dvh flex-col"><Header /><main className="flex-1">{children}</main><Footer /><Script src="/wa-form.js" strategy="afterInteractive" /></body>
    </html>
  );
}
