"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { footerData } from "@/data/cms";
import { useDesignSystem } from "@/context/DesignSystemContext";
import { cn } from "@/lib/utils";

export default function Footer() {
  const data = footerData;
  const { design } = useDesignSystem();
  const isLuxury = design === "luxury";

  return (
    <footer 
      className={cn(
        "relative z-10 pt-24 pb-12 px-4 md:px-8 transition-all duration-700",
        isLuxury 
          ? "bg-[#F9F8F6] border-t border-[#1A1A1A]/10 text-[#1A1A1A]" 
          : "bg-neo-bg bg-neo-grid border-t-8 border-black text-black"
      )}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16 mb-24">
        <div className="col-span-1 md:col-span-2">
          {isLuxury ? (
            <h2 className="text-3xl md:text-4xl font-serif text-[#1A1A1A] font-light tracking-[0.2em] uppercase mb-8 flex items-center">
              {data.logo}
              <Star className="inline-block ml-3 w-6 h-6 stroke-[1.5px] text-[#D4AF37] fill-[#D4AF37]/10" />
            </h2>
          ) : (
            <h2 className="text-[clamp(4rem,10vw,6rem)] md:text-8xl font-black uppercase tracking-tighter mb-8 border-4 border-black bg-neo-accent px-4 py-2 w-fit shadow-neo-sm -rotate-2">
              {data.logo}<Star className="inline-block ml-2 w-12 h-12 fill-black" />
            </h2>
          )}
          
          <div 
            className={cn(
              "max-w-sm transition-all duration-500",
              isLuxury 
                ? "p-0 border-0 bg-transparent shadow-none" 
                : "border-4 border-black bg-neo-white p-6 shadow-neo-sm rotate-1"
            )}
          >
            <p 
              className={cn(
                "leading-relaxed",
                isLuxury 
                  ? "font-sans text-xs tracking-wider text-[#6C6863]" 
                  : "font-bold uppercase tracking-widest text-sm text-black"
              )}
            >
              {data.description}
            </p>
          </div>
        </div>
        
        <div>
          <h4 
            className={cn(
              "font-black uppercase tracking-widest text-xl mb-6 pb-4",
              isLuxury 
                ? "font-serif text-sm tracking-[0.2em] font-light border-b border-[#1A1A1A]/5" 
                : "border-b-4 border-black"
            )}
          >
            Social
          </h4>
          <ul 
            className={cn(
              "flex flex-col gap-4 uppercase",
              isLuxury ? "font-sans text-xs tracking-[0.25em] font-medium" : "font-bold text-sm tracking-widest"
            )}
          >
            {data.socialLinks.map((link, idx) => (
              <li key={idx}>
                <Link 
                  href={link.url} 
                  className={cn(
                    "transition-all",
                    isLuxury
                      ? "text-[#6C6863] hover:text-[#D4AF37] duration-500"
                      : "hover:bg-neo-accent hover:border-black hover:px-2 border-4 border-transparent duration-100"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 
            className={cn(
              "font-black uppercase tracking-widest text-xl mb-6 pb-4",
              isLuxury 
                ? "font-serif text-sm tracking-[0.2em] font-light border-b border-[#1A1A1A]/5" 
                : "border-b-4 border-black"
            )}
          >
            Office
          </h4>
          <ul 
            className={cn(
              "flex flex-col gap-4 uppercase",
              isLuxury ? "font-sans text-xs tracking-[0.2em] font-medium text-[#6C6863]" : "font-bold text-sm tracking-widest"
            )}
          >
            {data.officeLines.map((line, idx) => (
              <li key={idx} className={isLuxury ? "leading-relaxed" : ""}>{line}</li>
            ))}
            <li className="mt-4">
              {isLuxury ? (
                <Link 
                  href={`mailto:${data.email}`} 
                  className="font-sans text-xs tracking-[0.25em] text-[#1A1A1A] border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] px-4 py-2 transition-all duration-500 inline-block uppercase"
                >
                  {data.email.toUpperCase()}
                </Link>
              ) : (
                <Link href={`mailto:${data.email}`} className="neo-btn-secondary px-4 py-2 text-xs md:text-sm inline-block">
                  {data.email.toUpperCase()}
                </Link>
              )}
            </li>
          </ul>
        </div>
      </div>
      
      <div 
        className={cn(
          "max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center transition-all duration-500",
          isLuxury 
            ? "pt-8 border-t border-[#1A1A1A]/10 font-sans text-[10px] tracking-[0.2em] uppercase text-[#6C6863] bg-transparent border-0 p-0 shadow-none mt-8" 
            : "pt-8 border-t-4 border-black font-bold text-xs uppercase tracking-widest bg-neo-white border-4 p-4 shadow-neo-sm"
        )}
      >
        <p>© {new Date().getFullYear()} Unique Identity Creation. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link 
            href="#" 
            className={cn(
              "transition-all",
              isLuxury
                ? "hover:text-[#D4AF37] duration-500"
                : "hover:bg-neo-accent px-2 py-1 border-2 border-transparent hover:border-black duration-100"
            )}
          >
            Privacy
          </Link>
          <Link 
            href="#" 
            className={cn(
              "transition-all",
              isLuxury
                ? "hover:text-[#D4AF37] duration-500"
                : "hover:bg-neo-accent px-2 py-1 border-2 border-transparent hover:border-black duration-100"
            )}
          >
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
