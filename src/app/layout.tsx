import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tweakbooks | Physical Bookstore in Bardoli, Gujarat since 1996",
  description: "Established in 1996 by Magan Lal, Tweakbooks is Bardoli's beloved local bookstore. Buy, rent, sell, and browse curated Fanfiction, Manga, Educational, and Biography books.",
  keywords: ["Tweakbooks", "Bookstore Bardoli", "Rent books Bardoli", "Refurbished books Gujarat", "Manga bookstore Bardoli", "Magan Lal bookstore"],
  authors: [{ name: "Magan Lal" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream-100 text-stone-900 selection:bg-maroon-100 selection:text-maroon-900">
        <Navbar />
        <main className="flex-grow pb-16 lg:pb-0">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}


