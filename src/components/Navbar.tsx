"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { X, Menu, Sparkles, Compass } from "lucide-react";
import { navbarData } from "@/data/cms";
import { useDesignSystem } from "@/context/DesignSystemContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  
  const { design, toggleDesign } = useDesignSystem();
  const isLuxury = design === "luxury";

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
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 py-4 md:px-8",
          isLuxury
            ? (scrolled || menuOpen ? "bg-[#F9F8F6]/90 backdrop-blur-md border-b border-[#1A1A1A]/10 py-3" : "bg-transparent")
            : (scrolled || menuOpen ? "bg-neo-bg border-b-4 border-black" : "bg-transparent")
        )}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link 
            href="/" 
            onClick={() => setMenuOpen(false)}
            className={cn(
              "relative z-50 transition-all",
              isLuxury 
                ? "text-xl font-serif tracking-[0.25em] font-light text-black hover:text-[#D4AF37] duration-500 uppercase"
                : "text-3xl font-black uppercase tracking-tighter border-4 border-black bg-neo-secondary px-3 py-1 shadow-neo-sm -rotate-2 hover:rotate-0 duration-200"
            )}
          >
            {data.logo}
          </Link>
          
          <nav className={cn(
            "hidden md:flex gap-6 uppercase tracking-widest",
            isLuxury ? "text-xs font-sans font-medium text-[#1A1A1A]" : "text-sm font-bold text-black"
          )}>
            {data.links.map((link) => (
              <Link 
                key={link.url} 
                href={link.url} 
                className={cn(
                  "transition-all",
                  isLuxury
                    ? "hover:text-[#D4AF37] tracking-[0.25em] duration-500 py-1"
                    : "border-4 border-transparent hover:border-black hover:bg-neo-accent hover:shadow-neo-sm px-3 py-2 duration-100"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-3">
            {/* Design System Toggle Button (Desktop Only) */}
            {isLuxury ? (
              <button
                onClick={toggleDesign}
                className="hidden md:flex items-center justify-center w-9 h-9 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] text-[#1A1A1A] transition-all duration-500 uppercase cursor-pointer shrink-0"
                title="Switch to Brutalist Mode"
              >
                <Compass className="w-4 h-4 animate-pulse" />
              </button>
            ) : (
              <button
                onClick={toggleDesign}
                className="hidden md:flex items-center justify-center w-10 h-10 border-4 border-black bg-neo-secondary text-black shadow-[2px_2px_0px_0px_#000] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-100 cursor-pointer -rotate-1 shrink-0"
                title="Switch to Luxury Mode"
              >
                <Sparkles className="w-4.5 h-4.5 stroke-[3px]" />
              </button>
            )}

            {/* CTA Button */}
            {isLuxury ? (
              <Link 
                href={data.ctaUrl} 
                className="hidden md:inline-block border border-[#1A1A1A] bg-[#1A1A1A] text-[#F9F8F6] hover:bg-transparent hover:text-[#1A1A1A] px-5 py-2.5 text-[10px] tracking-[0.2em] font-sans transition-all duration-500 uppercase"
              >
                {data.ctaLabel}
              </Link>
            ) : (
              <Link href={data.ctaUrl} className="hidden md:inline-block neo-btn px-6 py-3 text-sm">
                {data.ctaLabel}
              </Link>
            )}

            {/* Mobile Menu Action Button */}
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              className={cn(
                "relative z-50 flex items-center gap-2 md:hidden",
                isLuxury
                  ? "text-[10px] tracking-[0.25em] uppercase text-black hover:text-[#D4AF37] transition-colors duration-500 font-sans"
                  : "neo-btn px-4 py-2 text-xs"
              )}
            >
              {menuOpen ? (
                <>
                  Close <X className="w-4 h-4 stroke-[1.5px]" />
                </>
              ) : (
                <>
                  Menu <Menu className="w-4 h-4 stroke-[1.5px]" />
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      {menuOpen && (
        <div className={cn(
          "fixed inset-0 z-50 flex flex-col justify-between p-6 animate-in fade-in slide-in-from-top-4 duration-300",
          isLuxury 
            ? "bg-[#F9F8F6]/98 backdrop-blur-xl"
            : "bg-neo-bg/98 backdrop-blur-xl bg-neo-grid"
        )}>
          {/* Header replica inside drawer for visual alignment */}
          <div className="flex items-center justify-between w-full">
            <span className={cn(
              "font-serif tracking-[0.25em] text-sm uppercase transition-colors select-none",
              isLuxury ? "text-[#1A1A1A] italic" : "font-black text-black"
            )}>
              {isLuxury ? "uic." : "UIC_STUDIO"}
            </span>
            <button 
              onClick={() => setMenuOpen(false)}
              className={cn(
                "flex items-center gap-1.5 cursor-pointer z-50",
                isLuxury
                  ? "text-[10px] tracking-[0.25em] uppercase text-black hover:text-[#D4AF37] transition-colors duration-500 font-sans"
                  : "neo-btn px-4 py-2 text-xs"
              )}
            >
              Close <X className="w-4 h-4 stroke-[1.5px]" />
            </button>
          </div>

          {/* Centered navigation items list */}
          <nav className="flex flex-col gap-6 w-full max-w-sm mx-auto text-center justify-center my-auto">
            {data.links.map((link) => (
              <Link
                key={link.url}
                href={link.url}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "transition-all duration-300 uppercase tracking-widest block py-1.5",
                  isLuxury
                    ? "text-3xl font-serif font-light text-[#1A1A1A] hover:text-[#D4AF37] hover:scale-105"
                    : "text-4xl font-black text-black hover:text-neo-accent hover:-translate-y-0.5"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link 
              href={data.ctaUrl} 
              onClick={() => setMenuOpen(false)}
              className={cn(
                "transition-all w-full max-w-[280px] mx-auto block mt-4 font-sans tracking-[0.2em]",
                isLuxury
                  ? "border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] py-3.5 text-[10px] uppercase duration-500 text-black"
                  : "border-4 border-black bg-neo-accent text-white font-black text-xs py-3.5 shadow-neo-sm hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-neo-md duration-150 uppercase"
              )}
            >
              {data.ctaLabel}
            </Link>
          </nav>

          {/* Footer content with divider & minimal dynamic toggle */}
          <div className="w-full flex flex-col items-center justify-center gap-6 mt-auto">
            <div className={cn(
              "w-12 h-[1px]",
              isLuxury ? "bg-[#1A1A1A]/10" : "bg-black/20"
            )} />
            
            <div className="flex flex-col items-center gap-4">
              {isLuxury ? (
                <button
                  onClick={() => {
                    toggleDesign();
                    setMenuOpen(false);
                  }}
                  className="flex items-center justify-center w-10 h-10 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] text-[#1A1A1A] transition-all duration-500 uppercase cursor-pointer mx-auto shrink-0"
                  title="Switch to Brutalist Mode"
                >
                  <Compass className="w-4.5 h-4.5 animate-pulse" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    toggleDesign();
                    setMenuOpen(false);
                  }}
                  className="flex items-center justify-center w-11 h-11 border-4 border-black bg-neo-secondary text-black shadow-[2px_2px_0px_0px_#000] hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-100 cursor-pointer -rotate-1 mx-auto shrink-0"
                  title="Switch to Luxury Mode"
                >
                  <Sparkles className="w-5 h-5 stroke-[3px]" />
                </button>
              )}

              <span className={cn(
                "text-[8px] uppercase tracking-[0.25em] select-none",
                isLuxury ? "font-serif text-[#6C6863]/50 italic" : "font-sans font-bold text-black/40"
              )}>
                {isLuxury ? "© 2026 UIC — tokyo / milan" : "ESTABLISHED 2026 // NO PRESETS"}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
