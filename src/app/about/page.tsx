"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, Shield, Zap, Sparkles, Globe, Eye, Code, Cpu } from "lucide-react";
import { aboutData } from "@/data/cms";
import { useDesignSystem } from "@/context/DesignSystemContext";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

// Icon resolver map for dynamic rendering
const iconMap: Record<string, any> = { Code, Zap, Cpu, Globe, Shield, Sparkles };

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const data = aboutData;
  const { design } = useDesignSystem();
  const isLuxury = design === "luxury";

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance Animations
      gsap.from(".about-title", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out(1.5)",
      });

      // Scroll trigger animations for narrative cards
      gsap.from(".narrative-card", {
        scrollTrigger: {
          trigger: ".narrative-grid",
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        rotation: isLuxury ? 0 : 1,
        duration: 0.6,
        stagger: 0.2,
        ease: "power2.out",
        clearProps: "all"
      });

      // Scroll trigger animations for pillars
      gsap.from(".focus-pillar", {
        scrollTrigger: {
          trigger: ".pillars-grid",
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        rotation: isLuxury ? 0 : -1,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(1.2)",
        clearProps: "all"
      });
    }, containerRef);

    return () => ctx.revert();
  }, [isLuxury]);

  return (
    <div 
      ref={containerRef} 
      className={cn(
        "min-h-screen pt-28 pb-24 px-4 md:px-8 transition-all duration-700",
        isLuxury
          ? "bg-[#F9F8F6] border-b border-black/10 text-black"
          : "bg-neo-bg bg-neo-grid border-b-8 border-black text-black"
      )}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Back Link */}
        {isLuxury ? (
          <Link 
            href="/" 
            className="inline-flex items-center gap-3 mb-12 text-[10px] tracking-[0.25em] uppercase text-neo-accent hover:text-[#1A1A1A] transition-colors pb-1 border-b border-[#D4AF37]"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5px]" />
            Back to Architecture Craft
          </Link>
        ) : (
          <Link 
            href="/" 
            className="inline-flex items-center gap-3 neo-btn-secondary py-3 px-6 mb-12 -rotate-1 text-sm"
          >
            <ArrowLeft className="w-5 h-5 stroke-[3px]" />
            Back to Craft Core
          </Link>
        )}

        {/* Hero Title Section */}
        <div className="mb-16 md:mb-24">
          {isLuxury ? (
            <span className="inline-block font-sans text-xs tracking-[0.3em] uppercase text-[#D4AF37] font-medium mb-6">
              {data.badge}
            </span>
          ) : (
            <span className="inline-block border-4 border-black bg-neo-accent px-4 py-2 font-black uppercase tracking-widest text-xs md:text-sm -rotate-2 shadow-neo-sm mb-6 text-white">
              {data.badge}
            </span>
          )}
          
          {isLuxury ? (
            <h1 className="text-[clamp(2.3rem,8vw,6.5rem)] font-serif font-light leading-[1.0] text-[#1A1A1A]">
              {data.titleLine1}<br />
              <span className="text-[#D4AF37] italic font-serif font-normal bg-transparent border-0 px-0 py-0 shadow-none inline-block rotate-0 my-2">
                {data.titleHighlight}
              </span>
            </h1>
          ) : (
            <h1 className="text-[clamp(2.3rem,8vw,7rem)] font-black uppercase leading-[0.85] tracking-tighter text-black">
              {data.titleLine1}<br />
              <span className="text-neo-white text-stroke-2 relative inline-block rotate-1 bg-black px-6 py-2 shadow-neo-md my-2">
                {data.titleHighlight}
              </span>
            </h1>
          )}
          
          <p 
            className={cn(
              "max-w-2xl mt-6",
              isLuxury
                ? "font-sans text-xs md:text-sm tracking-wider text-[#6C6863] leading-relaxed"
                : "max-w-3xl font-bold uppercase tracking-wide text-sm md:text-base text-black/75"
            )}
          >
            {data.intro}
          </p>
        </div>

        {/* What is UIC & The Vision */}
        <div className="narrative-grid grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 mb-20 md:mb-32">
          {data.sections.map((section, idx) => {
            const Icon = iconMap[section.icon] || Code;
            return (
              <div
                key={idx}
                className={cn(
                  "narrative-card col-span-1 lg:col-span-6 relative overflow-hidden transition-all duration-500",
                  isLuxury
                    ? "border border-[#1A1A1A]/10 bg-[#EBE5DE]/20 p-8 md:p-12 shadow-sm rounded-none"
                    : `border-4 border-black ${section.color} p-8 md:p-12 shadow-neo-lg ${idx % 2 === 0 ? "-rotate-1" : "rotate-2"}`
                )}
              >
                <span 
                  className={cn(
                    "absolute top-4 right-4 font-mono text-[9px] uppercase",
                    isLuxury ? "tracking-widest text-[#6C6863]/50" : "opacity-40"
                  )}
                >
                  Section 0{idx + 1} / {section.title.split(" ").slice(-1)[0]}
                </span>
                
                {isLuxury ? (
                  <div className="border border-black/10 bg-[#1A1A1A] text-[#F9F8F6] w-12 h-12 flex items-center justify-center shadow-none mb-6">
                    <Icon className="w-5 h-5 stroke-[1.5px] text-[#D4AF37]" />
                  </div>
                ) : (
                  <div className={`border-4 border-black ${idx % 2 === 0 ? "bg-neo-secondary" : "bg-neo-accent text-white"} w-14 h-14 flex items-center justify-center shadow-neo-sm ${idx % 2 === 0 ? "rotate-12" : "-rotate-12"} mb-6`}>
                    <Icon className="w-8 h-8 stroke-[3px]" />
                  </div>
                )}
                
                <h2 
                  className={cn(
                    "mb-4",
                    isLuxury
                      ? "text-xl md:text-2xl font-serif font-light text-black tracking-wide"
                      : "text-2xl md:text-4xl font-black uppercase tracking-tighter"
                  )}
                >
                  {section.title}
                </h2>
                
                <p 
                  className={cn(
                    "leading-relaxed",
                    isLuxury
                      ? "font-sans text-xs tracking-wider text-[#6C6863]"
                      : "font-bold uppercase tracking-wide text-xs md:text-sm text-black/85"
                  )}
                >
                  {section.content}
                </p>
              </div>
            );
          })}
        </div>

        {/* Pillars of Focus */}
        <div className="mb-20 md:mb-32">
          <div 
            className={cn(
              "pb-4 mb-12 flex justify-between items-end",
              isLuxury ? "border-b border-black/10" : "border-b-4 border-black"
            )}
          >
            <h2 
              className={cn(
                "",
                isLuxury
                  ? "text-2xl md:text-3xl font-serif font-light tracking-wide text-black"
                  : "text-2xl md:text-5xl font-black uppercase tracking-tighter"
              )}
            >
              Strategic Pillars
            </h2>
            <span className="font-mono text-xs opacity-50 uppercase tracking-widest hidden md:inline">03 Focus Matrices</span>
          </div>

          <div className="pillars-grid grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.pillars.map((pillar, idx) => {
              const Icon = iconMap[pillar.icon] || Shield;
              const rotationClasses = ["rotate-1", "-rotate-1", "rotate-2"];
              const secondaryBgClasses = ["bg-neo-secondary", "bg-neo-white", "bg-neo-muted"];
              
              return (
                <div
                  key={idx}
                  className={cn(
                    "focus-pillar flex flex-col justify-between transition-all duration-500",
                    isLuxury
                      ? "border border-[#1A1A1A]/10 bg-[#F9F8F6] p-6 md:p-8 shadow-sm"
                      : `border-4 border-black ${pillar.color} p-6 md:p-8 shadow-neo-md ${rotationClasses[idx % 3]} ${pillar.textColor}`
                  )}
                >
                  <div>
                    {isLuxury ? (
                      <div className="border border-black/10 bg-[#EBE5DE]/40 w-10 h-10 flex items-center justify-center shadow-none mb-6 text-[#D4AF37]">
                        <Icon className="w-4.5 h-4.5 stroke-[1.5px]" />
                      </div>
                    ) : (
                      <div className={`border-2 border-black ${secondaryBgClasses[idx % 3]} w-10 h-10 flex items-center justify-center shadow-neo-sm ${idx % 2 === 0 ? "rotate-6" : "-rotate-6"} mb-6 text-black`}>
                        <Icon className="w-5 h-5 stroke-[2.5px]" />
                      </div>
                    )}
                    
                    <h3 
                      className={cn(
                        "mb-3",
                        isLuxury
                          ? "text-lg md:text-xl font-serif font-light text-black tracking-wide"
                          : "text-xl md:text-2xl font-black uppercase tracking-tighter"
                      )}
                    >
                      {pillar.title}
                    </h3>
                    
                    <p 
                      className={cn(
                        "leading-relaxed",
                        isLuxury
                          ? "text-xs font-sans tracking-wide text-[#6C6863]"
                          : "text-xs font-bold uppercase tracking-wide opacity-80"
                      )}
                    >
                      {pillar.desc}
                    </p>
                  </div>
                  
                  <div 
                    className={cn(
                      "pt-4 mt-6 text-[10px] font-mono uppercase",
                      isLuxury
                        ? "border-t border-[#1A1A1A]/10 text-[#6C6863]/70"
                        : `border-t-2 ${pillar.color === "bg-neo-accent" ? "border-white/20 opacity-70" : "border-black/10 text-black/55"}`
                    )}
                  >
                    {pillar.footer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action Section */}
        {isLuxury ? (
          <div className="border border-[#1A1A1A]/10 bg-[#1A1A1A] p-8 md:p-16 shadow-md text-center relative overflow-hidden text-[#F9F8F6]">
            <div className="absolute -top-12 -left-12 opacity-5 pointer-events-none">
              <Sparkles className="w-64 h-64 fill-white text-white" />
            </div>
            
            <h2 className="text-2xl md:text-4xl font-serif font-light leading-snug mb-6 text-[#F9F8F6]">
              Ready to Architect<br />
              <span className="text-[#D4AF37] italic font-serif font-normal my-2 inline-block">
                Your Platform?
              </span>
            </h2>
            <p className="max-w-md mx-auto font-sans text-xs tracking-wider text-[#EBE5DE]/80 leading-relaxed mb-8">
              Initiate a secure cryptographic handshake with our engineering core to lock in your design slot.
            </p>

            <div className="flex justify-center">
              <Link 
                href="/contact" 
                className="border border-[#F9F8F6] hover:bg-[#F9F8F6] hover:text-[#1A1A1A] py-4 px-8 text-xs tracking-[0.25em] font-sans transition-all duration-500 uppercase flex items-center justify-center gap-3 w-fit mx-auto"
              >
                <span>Initiate Commission Protocols</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5px]" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="border-4 border-black bg-neo-white p-8 md:p-16 shadow-neo-lg text-center relative overflow-hidden -rotate-1">
            <div className="absolute -top-12 -left-12 opacity-5 pointer-events-none">
              <Sparkles className="w-64 h-64 fill-black text-black" />
            </div>
            
            <h2 className="text-2xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-6">
              Ready to Architect<br />
              <span className="text-neo-white text-stroke-2 relative inline-block rotate-1 bg-black px-4 py-1 my-2">
                Your Platform?
              </span>
            </h2>
            <p className="max-w-xl mx-auto font-bold uppercase tracking-wide text-xs md:text-sm opacity-80 mb-8">
              Initiate a secure cryptographic handshake with our engineering core to lock in your design slot.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link href="/contact" className="neo-btn py-4 px-8 text-sm md:text-base flex items-center justify-center gap-3">
                Initiate Commission Protocols
                <ArrowRight className="w-5 h-5 stroke-[3px]" />
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
