"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, ArrowRight } from "lucide-react";
import { philosophyData } from "@/data/cms";
import { useDesignSystem } from "@/context/DesignSystemContext";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export default function PhilosophySection() {
  const container = useRef<HTMLDivElement>(null);
  const data = philosophyData;
  const { design } = useDesignSystem();
  const isLuxury = design === "luxury";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".philosophy-block", {
        scrollTrigger: { trigger: container.current, start: "top 75%" },
        y: 80, 
        opacity: 0, 
        rotation: isLuxury ? 0 : 2,
        duration: isLuxury ? 1.0 : 0.6, 
        stagger: 0.15, 
        ease: isLuxury ? "power3.out" : "power2.out",
        clearProps: "all",
      });
    }, container);
    return () => ctx.revert();
  }, [isLuxury]);

  const mlValues = ["ml-0", "ml-0 md:ml-12", "ml-0 md:ml-24"];

  return (
    <section 
      ref={container} 
      id="about" 
      className={cn(
        "py-24 md:py-32 px-4 md:px-8 transition-all duration-700 relative overflow-hidden",
        isLuxury 
          ? "bg-[#F9F8F6] border-b border-black/10 py-24 md:py-32" 
          : "bg-neo-white border-b-8 border-black"
      )}
    >
      {/* Decorative elements (Brutalist only) */}
      {!isLuxury && (
        <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-5 pointer-events-none">
          <Star className="w-96 h-96 fill-black animate-spin-slow" />
        </div>
      )}
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
        <div className="col-span-1 md:col-span-12 lg:col-span-9 z-10">
          {isLuxury ? (
            <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-serif font-light leading-[1.05] tracking-tight text-black philosophy-block">
              {data.headingLines.map((line, i) => {
                const isSecond = i === 1;
                return (
                  <span
                    key={i}
                    className={cn(
                      "block",
                      isSecond ? "font-serif italic text-neo-accent font-normal" : "text-black"
                    )}
                  >
                    {line.text}
                  </span>
                );
              })}
            </h2>
          ) : (
            <h2 className="text-[clamp(2rem,8vw,6rem)] font-black uppercase leading-[0.9] tracking-tighter philosophy-block">
              {data.headingLines.map((line, i) => (
                <span
                  key={i}
                  className={`block ${mlValues[i] || ""} border-4 border-black ${line.color} p-2 md:p-4 shadow-neo-md ${line.rotation} ${i < data.headingLines.length - 1 ? "mb-2 md:mb-4" : ""} w-fit ${line.color === "bg-neo-accent" ? "text-white" : ""}`}
                >
                  {line.text}
                </span>
              ))}
            </h2>
          )}
        </div>
        
        <div className="col-span-1 md:col-span-12 lg:col-span-8 lg:col-start-5 mt-8 lg:mt-16 philosophy-block">
          {isLuxury ? (
            <div>
              <p className="drop-cap text-base md:text-xl text-neo-muted leading-relaxed font-sans mb-8">
                {data.body}
              </p>
              <div className="flex justify-start">
                <Link 
                  href={data.ctaUrl} 
                  className="neo-btn flex items-center justify-center gap-4 text-xs font-medium uppercase tracking-[0.2em]"
                >
                  <span>{data.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 stroke-[2px]" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="border-4 border-black bg-neo-muted p-8 md:p-12 shadow-neo-lg rotate-1">
              <p className="font-bold uppercase tracking-widest text-lg md:text-2xl leading-relaxed text-black mb-8">
                {data.body}
              </p>
              <div className="flex justify-start">
                <Link href={data.ctaUrl} className="neo-btn px-6 py-3 text-sm flex items-center gap-3">
                  {data.ctaLabel}
                  <ArrowRight className="w-4 h-4 stroke-[3px]" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

