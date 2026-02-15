// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sandusit Pumpreda | Portfolio",
  description: "Official Portfolio of Sandusit Pumpreda",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-800`}>
        <Navbar />
        {/* ลบ container/padding เดิมออกเพื่อให้ Hero Section เต็มจอได้ในบางหน้า */}
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}