"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out px-4 py-4 md:px-8",
        scrolled ? "bg-neo-bg border-b-4 border-black" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-3xl font-black uppercase tracking-tighter border-4 border-black bg-neo-secondary px-3 py-1 shadow-neo-sm -rotate-2 hover:rotate-0 transition-transform duration-200">
          UIC
        </Link>
        <nav className="hidden md:flex gap-6 text-sm font-bold uppercase tracking-widest text-black">
          <Link href="#work" className="border-4 border-transparent hover:border-black hover:bg-neo-accent hover:shadow-neo-sm px-3 py-2 transition-all duration-100">Work</Link>
          <Link href="#services" className="border-4 border-transparent hover:border-black hover:bg-neo-accent hover:shadow-neo-sm px-3 py-2 transition-all duration-100">Services</Link>
          <Link href="#process" className="border-4 border-transparent hover:border-black hover:bg-neo-accent hover:shadow-neo-sm px-3 py-2 transition-all duration-100">Process</Link>
          <Link href="#about" className="border-4 border-transparent hover:border-black hover:bg-neo-accent hover:shadow-neo-sm px-3 py-2 transition-all duration-100">About</Link>
        </nav>
        <Link href="#contact" className="hidden md:inline-block font-bold text-sm uppercase tracking-widest border-4 border-black px-6 py-3 bg-neo-accent text-black shadow-neo-sm transition-all duration-100 hover:-translate-y-1 hover:shadow-neo-md active:translate-x-[4px] active:translate-y-[4px] active:shadow-none">
          Contact
        </Link>
        <button className="md:hidden border-4 border-black bg-neo-accent px-4 py-2 font-bold uppercase text-sm shadow-neo-sm active:translate-x-[2px] active:translate-y-[2px] active:shadow-none">
          Menu
        </button>
      </div>
    </header>
  );
}
