import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Forest Haven Retreat | Where Nature Meets Comfort",
  description:
    "Luxury forest retreat in Ranchi, Jharkhand. Experience eco-conscious hospitality surrounded by Sal forests. Book rooms, experiences, and events.",
  keywords:
    "hotel, retreat, Ranchi, Jharkhand, nature, forest, luxury, eco-friendly",
  openGraph: {
    title: "Forest Haven Retreat",
    description: "Where Nature Meets Comfort",
    url: "https://foresthavenretreat.com",
    siteName: "Forest Haven Retreat",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@300;400;500;600;700&family=Cormorant+Garamond:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#f5ede3] text-[#2b1d14] antialiased flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
