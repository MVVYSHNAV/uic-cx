"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { ctaData } from "@/data/cms";
import { useDesignSystem } from "@/context/DesignSystemContext";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export default function CtaSection() {
  const container = useRef<HTMLDivElement>(null);
  const data = ctaData;
  const { design } = useDesignSystem();
  const isLuxury = design === "luxury";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-text", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        rotation: isLuxury ? 0 : 2,
        duration: isLuxury ? 1.0 : 0.8,
        stagger: 0.1,
        ease: isLuxury ? "power3.out" : "back.out(1.5)",
      });
      gsap.from(".cta-btn", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
        },
        scale: 0.8,
        rotation: isLuxury ? 0 : -4,
        duration: isLuxury ? 0.8 : 0.5,
        ease: isLuxury ? "power3.out" : "back.out(2)",
        delay: 0.4,
      });
    }, container);
    return () => ctx.revert();
  }, [isLuxury]);

  return (
    <section 
      ref={container} 
      id="contact" 
      className={cn(
        "py-32 md:py-48 flex flex-col justify-center items-center relative overflow-hidden px-4 text-center transition-all duration-700",
        isLuxury 
          ? "bg-[#1A1A1A] text-[#F9F8F6] border-b border-black/10" 
          : "bg-neo-secondary border-b-8 border-black"
      )}
    >
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        {isLuxury ? (
          <div className="border-b border-[#D4AF37] pb-1 mb-8 cta-text">
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-medium">Ready to partner?</span>
          </div>
        ) : (
          <div className="border-4 border-black bg-neo-white px-6 py-2 shadow-neo-sm rotate-2 mb-8 cta-text">
            <span className="font-black uppercase tracking-widest text-lg">Ready?</span>
          </div>
        )}
        
        {isLuxury ? (
          <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-serif font-light leading-[1.1] tracking-tight mb-8 cta-text text-[#F9F8F6]">
            {data.titleLine1}<br />
            <span className="font-serif italic text-neo-accent font-normal block mt-2">
              {data.titleHighlight}
            </span>
          </h2>
        ) : (
          <h2 className="text-[clamp(2.5rem,10vw,8rem)] font-black uppercase leading-[0.85] tracking-tighter mb-8 cta-text text-stroke-2">
            {data.titleLine1}<br />
            <span className="text-black text-stroke-0 block mt-4 border-4 border-black bg-neo-white px-4 md:px-8 shadow-neo-md -rotate-1">
              {data.titleHighlight}
            </span>
          </h2>
        )}

        {isLuxury ? (
          <p className="font-sans text-sm md:text-base text-[#EBE5DE]/85 max-w-xl mb-12 cta-text">
            {data.subtitle}
          </p>
        ) : (
          <p className="font-bold uppercase tracking-widest text-sm md:text-base text-black max-w-xl mb-12 border-4 border-black bg-neo-white p-4 shadow-neo-sm -rotate-1 cta-text">
            {data.subtitle}
          </p>
        )}
        
        {isLuxury ? (
          <Link 
            href={data.ctaUrl} 
            className="cta-btn neo-btn flex items-center justify-center gap-4 text-xs font-medium uppercase tracking-[0.25em] px-12 py-6"
          >
            <span>{data.ctaLabel}</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5px]" />
          </Link>
        ) : (
          <Link href={data.ctaUrl} className="cta-btn neo-btn flex items-center justify-center gap-4 text-xl md:text-3xl px-12 md:px-16 py-6 md:py-8 rotate-1">
            {data.ctaLabel}
            <ArrowRight className="w-8 h-8 md:w-12 md:h-12 stroke-[4px]" />
          </Link>
        )}
      </div>
    </section>
  );
}

