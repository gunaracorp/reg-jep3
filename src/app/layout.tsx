import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JE-P3 - Jaringan Ekosistem Pengusaha Persatuan Pembangunan",
  description: "Bergabung dengan JE-P3 - Kuasai Cara Bertahan Hidup & Raup Cuan di Era Digital 2026-2030. 75% OFF untuk 847 slot pertama.",
  keywords: ["JE-P3", "Jaringan Ekosistem Pengusaha", "Persatuan Pembangunan", "bisnis digital", "ekosistem bisnis", "2026-2030", "digital transformation", "AI", "blockchain"],
  authors: [{ name: "JE-P3 Team" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "JE-P3 - Jaringan Ekosistem Pengusaha Persatuan Pembangunan",
    description: "Bergabung dengan JE-P3 - Kuasai Cara Bertahan Hidup & Raup Cuan di Era Digital 2026-2030.",
    url: "https://pppbisnis.com",
    siteName: "JE-P3",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JE-P3 - Jaringan Ekosistem Pengusaha Persatuan Pembangunan",
    description: "Bergabung dengan JE-P3 - Kuasai Cara Bertahan Hidup & Raup Cuan di Era Digital 2026-2030.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
