import type { Metadata } from "next";
import { Space_Grotesk, Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/SmoothScrolling";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DesignSystemProvider } from "@/context/DesignSystemContext";
import LuxuryVisualEffects from "@/components/LuxuryVisualEffects";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "UIC — Unique Identity Creation",
  description: "A neo-brutalist digital identity architecture craft.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${playfairDisplay.variable} ${inter.variable} h-full antialiased luxury-mode`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-neo-bg text-neo-fg">
        <DesignSystemProvider>
          <SmoothScrolling>
            <LuxuryVisualEffects />
            <Navbar />
            <main className="flex-1 relative z-10 pt-24">{children}</main>
            <Footer />
          </SmoothScrolling>
        </DesignSystemProvider>
      </body>
    </html>
  );
}


