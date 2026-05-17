"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { X, Menu } from "lucide-react";
import { navbarData } from "@/data/cms";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const data = navbarData;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [menuOpen]);

  const bgColors = ["bg-neo-white", "bg-neo-secondary", "bg-neo-white", "bg-neo-muted"];
  const rotations = ["rotate-1", "-rotate-2", "rotate-2", "-rotate-1"];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-4 py-4 md:px-8",
          scrolled || menuOpen ? "bg-neo-bg border-b-4 border-black" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link 
            href="/" 
            onClick={() => setMenuOpen(false)}
            className="text-3xl font-black uppercase tracking-tighter border-4 border-black bg-neo-secondary px-3 py-1 shadow-neo-sm -rotate-2 hover:rotate-0 transition-transform duration-200 relative z-50"
          >
            {data.logo}
          </Link>
          
          <nav className="hidden md:flex gap-6 text-sm font-bold uppercase tracking-widest text-black">
            {data.links.map((link) => (
              <Link key={link.url} href={link.url} className="border-4 border-transparent hover:border-black hover:bg-neo-accent hover:shadow-neo-sm px-3 py-2 transition-all duration-100">
                {link.label}
              </Link>
            ))}
          </nav>
          
          <Link href={data.ctaUrl} className="hidden md:inline-block neo-btn px-6 py-3 text-sm">
            {data.ctaLabel}
          </Link>

          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden neo-btn px-4 py-2 text-xs relative z-50 flex items-center gap-2"
          >
            {menuOpen ? (
              <>
                Close <X className="w-4 h-4 stroke-[3px]" />
              </>
            ) : (
              <>
                Menu <Menu className="w-4 h-4 stroke-[3px]" />
              </>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-neo-bg bg-neo-grid z-40 flex flex-col justify-center items-center p-6 border-b-8 border-black animate-in fade-in zoom-in-95 duration-200">
          <nav className="flex flex-col gap-6 w-full max-w-sm text-center">
            {data.links.map((link, i) => (
              <Link
                key={link.url}
                href={link.url}
                onClick={() => setMenuOpen(false)}
                className={`text-4xl font-black uppercase tracking-tighter border-4 border-black ${bgColors[i % bgColors.length]} py-3 px-6 shadow-neo-md hover:bg-neo-accent hover:-translate-y-1 transition-all duration-150 ${rotations[i % rotations.length]}`}
              >
                {link.label}
              </Link>
            ))}
            <Link 
              href={data.ctaUrl} 
              onClick={() => setMenuOpen(false)}
              className="text-4xl font-black uppercase tracking-tighter border-4 border-black bg-neo-accent text-white py-4 px-6 shadow-neo-md hover:-translate-y-1 transition-all duration-150 rotate-1 mt-4"
            >
              {data.ctaLabel}
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
