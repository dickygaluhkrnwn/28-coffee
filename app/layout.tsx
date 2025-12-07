import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// 1. Setup Font Sans (Inter)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// 2. Setup Font Serif (Playfair Display)
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

// 3. Metadata SEO
export const metadata: Metadata = {
  title: "28 Coffee | Your 24/7 Sanctuary in Jogja",
  description: "Cafe 24 jam di Sleman, Jogja. Tempat nongkrong nyaman dengan Live Music, WiFi kencang, dan beragam menu kopi serta makanan lezat.",
  keywords: ["28 Coffee", "Cafe Jogja 24 Jam", "Tempat Nongkrong Sleman", "Live Music Cafe Jogja", "Cafe Tugas Jogja"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-coffee-950 text-cream-50 font-sans`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}