import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Belajar Next.js",
  description: "Latihan Next.js langkah demi langkah",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900">
        <nav className="flex items-center gap-6 border-b border-zinc-200 bg-white px-6 py-4">
          <span className="font-bold">BelajarNext</span>
          <Link href="/" className="text-sm hover:underline">
            Home
          </Link>
          <Link href="/about" className="text-sm hover:underline">
            About
          </Link>
        </nav>

        <main className="flex-1 p-6">{children}</main>

        <footer className="border-t border-zinc-200 bg-white px-6 py-4 text-sm text-zinc-500">
          Footer dari layout.tsx (selalu tampil di semua halaman)
        </footer>
      </body>
    </html>
  );
}
