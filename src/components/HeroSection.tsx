"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, Star, Compass } from "lucide-react";
import { heroData } from "@/data/cms";
import { useDesignSystem } from "@/context/DesignSystemContext";
import { cn } from "@/lib/utils";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  
  const data = heroData;
  const { design } = useDesignSystem();
  const isLuxury = design === "luxury";

  useEffect(() => {
    // 1. Text entrance GSAP animation
    const ctx = gsap.context(() => {
      gsap.from(".hero-text", {
        y: 40,
        opacity: 0,
        duration: isLuxury ? 1.4 : 0.8,
        stagger: 0.08,
        ease: isLuxury ? "power4.out" : "power2.out",
        delay: 0.1,
      });

      gsap.from(".hero-visual-card", {
        scale: 0.95,
        opacity: 0,
        duration: isLuxury ? 1.6 : 1.0,
        ease: isLuxury ? "power3.out" : "back.out(1.2)",
        delay: 0.4,
      });

      gsap.from(".hero-ticker", {
        y: 30,
        opacity: 0,
        duration: 1.0,
        ease: "power2.out",
        delay: 0.6,
      });
    }, containerRef);

    // 2. Interactive mouse movement tracking
    const handleMouseMove = (e: MouseEvent) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Soft glow trail in Luxury mode
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          x: x - 150,
          y: y - 150,
          duration: 0.6,
          ease: "power2.out",
        });
      }

      // Parallax rotation & offset on interactive preview card
      if (cardRef.current) {
        const card = cardRef.current;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const deltaX = (e.clientX - (rect.left + centerX)) / 30;
        const deltaY = (e.clientY - (rect.top + centerY)) / 30;

        gsap.to(card, {
          x: deltaX * 0.8,
          y: deltaY * 0.8,
          rotateY: deltaX * 0.6,
          rotateX: -deltaY * 0.6,
          duration: 0.8,
          ease: "power3.out",
          transformPerspective: 1000,
        });
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      ctx.revert();
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, [isLuxury]);

  return (
    <section 
      ref={containerRef} 
      className={cn(
        "relative min-h-[95dvh] flex flex-col justify-center px-4 md:px-8 pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden transition-all duration-700",
        isLuxury 
          ? "bg-[#F9F8F6] border-b border-[#1A1A1A]/10" 
          : "bg-neo-bg bg-neo-grid border-b-8 border-black"
      )}
    >
      {/* 1. Ambient luxury glow trail */}
      {isLuxury && (
        <div 
          ref={glowRef} 
          className="absolute w-[300px] h-[300px] rounded-full bg-radial from-[#D4AF37]/08 to-transparent pointer-events-none select-none z-0 blur-2xl opacity-70 mix-blend-multiply"
          style={{ transform: "translate3d(-999px, -999px, 0)" }}
        />
      )}

      {/* Decorative vertical lines and indicators for Luxury */}
      {isLuxury && (
        <>
          <div className="absolute top-0 left-12 w-[1px] h-full bg-[#1A1A1A]/05 pointer-events-none" />
          <div className="absolute top-0 right-12 w-[1px] h-full bg-[#1A1A1A]/05 pointer-events-none" />
          <div className="absolute top-36 right-16 hidden lg:block text-vertical text-[9px] tracking-[0.35em] uppercase text-neo-muted font-sans pointer-events-none select-none font-medium">
            Unique Identity / Crafting Digital Empires • Vol. 01
          </div>
        </>
      )}

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center flex-1">
        {/* Left Column (Main Info) */}
        <div className={cn("col-span-1 lg:col-span-7 flex flex-col justify-center", isLuxury && "lg:col-start-2")}>
          <div 
            className={cn(
              "inline-block mb-8 hero-text self-start",
              isLuxury 
                ? "border-b border-[#D4AF37] pb-1.5" 
                : "border-4 border-black bg-neo-muted px-4 py-2 -rotate-2 shadow-neo-sm"
            )}
          >
            <span 
              className={cn(
                "uppercase tracking-widest text-sm text-black flex items-center gap-2",
                isLuxury ? "font-sans text-[10px] tracking-[0.3em] font-semibold text-neo-accent" : "font-black md:text-base"
              )}
            >
              {!isLuxury && <Star className="w-4 h-4 fill-black text-black stroke-[3px]" />}
              {isLuxury && <Compass className="w-3.5 h-3.5 text-neo-accent animate-pulse" />}
              {data.badge}
            </span>
          </div>

          <h1 
            className={cn(
              "leading-[0.95] tracking-tighter uppercase text-black mb-6 md:mb-8",
              isLuxury 
                ? "font-serif text-[clamp(2.5rem,8vw,6.5rem)] font-light normal-case" 
                : "font-black text-[clamp(2.8rem,9vw,7.5rem)]"
            )}
          >
            {data.titleLines.map((line, i) => {
              if (line === data.highlightWord) {
                return isLuxury ? (
                  <span key={i} className="block hero-text text-neo-accent font-serif italic font-normal py-1">
                    {line}
                  </span>
                ) : (
                  <span key={i} className="block hero-text text-neo-white text-stroke-2 relative inline-block rotate-1 my-2 bg-neo-accent border-4 border-black px-4 shadow-neo-md">
                    {line}
                  </span>
                );
              }
              return (
                <span key={i} className={`block hero-text ${i > 0 ? "mt-2" : ""}`}>
                  {line}
                </span>
              );
            })}
          </h1>

          <p 
            className={cn(
              "leading-relaxed hero-text mb-8 md:mb-12",
              isLuxury 
                ? "max-w-xl text-base md:text-lg text-neo-muted font-sans" 
                : "max-w-lg font-bold uppercase tracking-widest text-sm md:text-base bg-neo-white border-4 border-black p-5 shadow-neo-md -rotate-1 text-black"
            )}
          >
            {data.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-6 hero-text w-full sm:w-auto z-10 self-start">
            <Link 
              href={data.ctaPrimary.url} 
              className={cn(
                "neo-btn flex items-center justify-center gap-4 group text-base md:text-lg w-full sm:w-auto cursor-pointer",
                isLuxury && "px-10 py-5 border border-[#1A1A1A] bg-[#1A1A1A] text-[#F9F8F6] hover:bg-transparent hover:text-[#1A1A1A] transition-all duration-500 font-sans tracking-[0.15em] text-xs uppercase"
              )}
            >
              <span>{data.ctaPrimary.label}</span>
              <ArrowRight className="w-5 h-5 stroke-[2px] md:stroke-[3px] group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href={data.ctaSecondary.url} 
              className={cn(
                "neo-btn-secondary flex items-center justify-center gap-4 text-base md:text-lg w-full sm:w-auto cursor-pointer",
                isLuxury && "px-10 py-5 border border-[#1A1A1A]/30 hover:border-[#1A1A1A] bg-transparent text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F9F8F6] transition-all duration-500 font-sans tracking-[0.15em] text-xs uppercase"
              )}
            >
              <span>{data.ctaSecondary.label}</span>
            </Link>
          </div>
        </div>

        {/* Right Column (High-Fidelity Parallax Interactive Frame) */}
        <div className="col-span-1 lg:col-span-4 hidden lg:flex justify-center items-center z-20">
          <div 
            ref={cardRef} 
            className="hero-visual-card w-full max-w-[340px] aspect-[3/4] relative transition-shadow duration-500"
          >
            {isLuxury ? (
              // Luxury Editorial Visual Frame
              <div className="w-full h-full border border-[#D4AF37]/30 bg-[#EBE5DE]/30 p-4 shadow-[0_16px_48px_rgba(0,0,0,0.06)] hover:shadow-[0_24px_64px_rgba(0,0,0,0.12)] transition-all duration-700 ease-out group overflow-hidden">
                <div className="w-full h-[90%] relative overflow-hidden bg-[#1D1C1A] border border-[#1A1A1A]/10">
                  <Image
                    src="/project_one.png"
                    alt="Luxury preview graphic"
                    fill
                    className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/30 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="h-[10%] flex items-center justify-between mt-2 px-1">
                  <span className="font-serif text-[11px] text-[#1A1A1A] italic">{data.cardLuxuryTitle || "identity curation"}</span>
                  <span className="font-sans text-[8px] uppercase tracking-[0.25em] text-[#6C6863]">{data.cardLuxurySub || "tokyo / milan"}</span>
                </div>
              </div>
            ) : (
              // Brutalist Dynamic Visual Poster
              <div className="w-full h-full border-8 border-black bg-neo-accent p-6 flex flex-col justify-between shadow-neo-lg rotate-2 hover:rotate-0 transition-all duration-300 relative group overflow-hidden select-none">
                <div className="absolute top-0 right-0 w-24 h-24 bg-neo-white border-b-8 border-l-8 border-black flex items-center justify-center -rotate-12 group-hover:rotate-0 transition-transform">
                  <Star className="w-10 h-10 fill-black text-black stroke-[4px]" />
                </div>
                <div>
                  {(data.cardBrutalistTitle || ["BESPOKE", "CRAFT"]).map((word, idx) => (
                    <div 
                      key={idx} 
                      className={cn(
                        "font-black tracking-tighter uppercase leading-[0.8]",
                        idx === 0 ? "text-4xl mb-2 text-white text-stroke-2" : "text-6xl text-black"
                      )}
                    >
                      {word}
                    </div>
                  ))}
                </div>
                <div className="border-4 border-black bg-neo-white p-4 shadow-neo-sm">
                  {(data.cardBrutalistPoints || ["* ZERO COOKIE CUTTER CODE", "* STUNNING CUSTOM UI/UX"]).map((point, idx) => (
                    <p key={idx} className={cn("font-black text-[11px] uppercase tracking-wider text-black", idx > 0 && "mt-1")}>
                      {point}
                    </p>
                  ))}
                </div>
                <div className="absolute -bottom-8 -right-8 w-28 h-28 border-4 border-black bg-neo-secondary rounded-full flex items-center justify-center animate-spin duration-[15s] linear shadow-neo-sm">
                  <Star className="w-10 h-10 fill-black text-black stroke-[4px]" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Horizontal Infinite Marquee Ticker Tape */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden w-full border-t-2 border-black/10 py-3 md:py-4 z-10 hero-ticker bg-transparent">
        {isLuxury ? (
          <div className="flex w-max select-none pointer-events-none">
            <div className="animate-marquee-slow flex gap-12 font-serif text-[10px] tracking-[0.35em] uppercase text-[#6C6863]/60 italic font-light shrink-0 min-w-full">
              {(data.marqueeLuxury || ["UNIQUE IDENTITY CREATION", "DIGITAL ARCHITECTURE", "EDITORIAL UX DESIGN", "CRAFTED FOR ROYAL EMPIRES", "TOKYO // MILAN"]).map((item, idx) => (
                <span key={idx} className="flex items-center gap-12">
                  <span>{item}</span>
                  <span>•</span>
                </span>
              ))}
            </div>
            <div className="animate-marquee-slow flex gap-12 font-serif text-[10px] tracking-[0.35em] uppercase text-[#6C6863]/60 italic font-light shrink-0 min-w-full" aria-hidden="true">
              {(data.marqueeLuxury || ["UNIQUE IDENTITY CREATION", "DIGITAL ARCHITECTURE", "EDITORIAL UX DESIGN", "CRAFTED FOR ROYAL EMPIRES", "TOKYO // MILAN"]).map((item, idx) => (
                <span key={idx} className="flex items-center gap-12">
                  <span>{item}</span>
                  <span>•</span>
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex w-max border-t-4 border-b-4 border-black bg-neo-accent select-none pointer-events-none py-1 -rotate-1 shadow-neo-sm">
            <div className="animate-marquee flex gap-8 font-black text-xs uppercase text-black tracking-widest shrink-0 min-w-full">
              {(data.marqueeBrutalist || ["ESTABLISHED 2026", "NO PRESETS", "ONLY CUSTOM INDUSTRIAL DIGITAL ARCHITECTURE", "SHARP NEO-BRUTALIST EDGES ONLY", "MADE TO LEAVE A MARK"]).map((item, idx) => (
                <span key={idx} className="flex items-center gap-8">
                  <span>{item}</span>
                  <span>//</span>
                </span>
              ))}
            </div>
            <div className="animate-marquee flex gap-8 font-black text-xs uppercase text-black tracking-widest shrink-0 min-w-full" aria-hidden="true">
              {(data.marqueeBrutalist || ["ESTABLISHED 2026", "NO PRESETS", "ONLY CUSTOM INDUSTRIAL DIGITAL ARCHITECTURE", "SHARP NEO-BRUTALIST EDGES ONLY", "MADE TO LEAVE A MARK"]).map((item, idx) => (
                <span key={idx} className="flex items-center gap-8">
                  <span>{item}</span>
                  <span>//</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
