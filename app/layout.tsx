import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "WanderLust - Your Travel Companion",
  description:
    "Discover amazing travel destinations and book your next adventure with WanderLust",
  keywords: "travel, tourism, destinations, tour packages, vacation",
  authors: [{ name: "WanderLust" }],
  openGraph: {
    title: "WanderLust - Your Travel Companion",
    description:
      "Discover amazing travel destinations and book your next adventure",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
