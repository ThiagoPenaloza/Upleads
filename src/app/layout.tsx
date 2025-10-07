import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Upleads — Fast, Simple, and Reliable Lead CRM",
  description: "A clean, fast CRM built for paid-traffic marketers. Join our early access list.",
  metadataBase: new URL("https://upleads.com"),
  openGraph: {
    title: "Upleads — Fast, Simple, and Reliable Lead CRM",
    description: "A clean, fast CRM built for paid-traffic marketers. Join our early access list.",
    url: "https://upleads.com",
    siteName: "Upleads",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Upleads — Fast, Simple, and Reliable Lead CRM",
    description: "A clean, fast CRM built for paid-traffic marketers. Join our early access list.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} font-sans antialiased min-h-screen bg-gradient-to-br from-[#0B0C10] via-[#121212] to-[#1a1a1a] text-zinc-100`}
      >
        {children}
      </body>
    </html>
  );
}
