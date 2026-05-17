import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/SmoothScrolling";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UIC — Unique Identity Creation",
  description: "A neo-brutalist digital identity architecture studio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-neo-bg text-neo-fg">
        <SmoothScrolling>
          <Navbar />
          <main className="flex-1 relative z-10 pt-24">{children}</main>
          <Footer />
        </SmoothScrolling>
      </body>
    </html>
  );
}
