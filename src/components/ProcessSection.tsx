"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Target, Fingerprint, Sparkles, Code, Rocket, ArrowRight, ChevronDown } from "lucide-react";
import { processData } from "@/data/cms";
import { useDesignSystem } from "@/context/DesignSystemContext";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

// Icon resolver — maps string names from CMS to Lucide components
const iconMap: Record<string, any> = { Search, Target, Fingerprint, Sparkles, Code, Rocket };

export default function ProcessSection() {
  const container = useRef<HTMLDivElement>(null);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const data = processData;
  const { design } = useDesignSystem();
  const isLuxury = design === "luxury";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".process-title", {
        scrollTrigger: { trigger: container.current, start: "top 75%" },
        y: 60, opacity: 0, duration: 0.8, ease: "power3.out", clearProps: "all",
      });
      gsap.from(".process-step", {
        scrollTrigger: { trigger: ".process-grid", start: "top 80%" },
        y: 80, 
        opacity: 0, 
        rotation: isLuxury ? 0 : 3,
        duration: isLuxury ? 1.0 : 0.6, 
        stagger: 0.12, 
        ease: isLuxury ? "power3.out" : "back.out(1.2)", 
        clearProps: "all",
      });
    }, container);
    return () => ctx.revert();
  }, [isLuxury]);

  return (
    <section 
      ref={container} 
      id="process" 
      className={cn(
        "py-24 md:py-32 px-4 md:px-8 transition-all duration-700 relative overflow-hidden",
        isLuxury 
          ? "bg-[#EBE5DE]/35 border-b border-black/10" 
          : "bg-neo-muted border-b-8 border-black"
      )}
    >
      <div 
        className={cn(
          "absolute top-16 right-12 font-light select-none pointer-events-none hidden xl:block leading-none tracking-tighter uppercase",
          isLuxury 
            ? "font-serif text-[#D4AF37]/8 text-[18rem]" 
            : "font-black text-black/[0.03] text-[15rem]"
        )}
      >
        {String(data.length).padStart(2, "0")}
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="process-title mb-16 md:mb-24">
          <div className={cn("flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8", isLuxury ? "border-b border-black/10" : "border-b-4 border-black")}>
            <div>
              {isLuxury ? (
                <div className="border-b border-[#D4AF37] pb-1 w-fit mb-4">
                  <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-neo-accent">How We Partner</span>
                </div>
              ) : (
                <span className="inline-block border-4 border-black bg-neo-accent px-4 py-2 font-black uppercase tracking-widest text-xs -rotate-2 shadow-neo-sm mb-4 text-white">How We Work</span>
              )}
              
              {isLuxury ? (
                <h2 className="text-[clamp(2.5rem,8vw,5.5rem)] font-serif font-light leading-[1.05] tracking-tight text-black">
                  Build <span className="font-serif italic text-neo-accent">Methodology</span>
                </h2>
              ) : (
                <h2 className="text-[clamp(2.5rem,8vw,6rem)] font-black uppercase leading-[0.85] tracking-tighter text-black">
                  Build<br />
                  <span className="text-neo-white text-stroke-2 relative inline-block rotate-1 bg-black px-4 py-1 shadow-neo-md">Methodology</span>
                </h2>
              )}
            </div>
            <p className={cn("max-w-sm tracking-wide text-xs md:text-sm md:text-right", isLuxury ? "text-neo-muted font-sans" : "font-bold uppercase tracking-widest text-black/70")}>
              {data.length} precision-engineered phases that transform concepts into sovereign digital identities.
            </p>
          </div>
        </div>

        <div className="process-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
          {data.map((step, index) => {
            const Icon = iconMap[step.icon] || Code;
            const isExpanded = expandedStep === index;

            const cardWrapperClass = isLuxury
              ? "process-step group cursor-pointer"
              : `process-step group cursor-pointer ${step.rotation}`;

            const cardClass = isLuxury
              ? cn(
                  "relative border border-black/10 bg-[#F9F8F6] p-8 transition-all duration-500 h-full flex flex-col justify-between",
                  isExpanded ? "shadow-[0_8px_30px_rgba(0,0,0,0.06)] -translate-y-1.5" : "shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
                )
              : cn(
                  `relative border-4 border-black ${step.color} p-6 md:p-8 shadow-neo-md transition-all duration-300 h-full flex flex-col`,
                  isExpanded ? "shadow-neo-lg -translate-y-2 rotate-0" : "group-hover:-translate-y-1 group-hover:shadow-neo-lg"
                );

            return (
              <div key={index} className={cardWrapperClass} onClick={() => setExpandedStep(isExpanded ? null : index)}>
                <div className={cardClass}>
                  <div>
                    <div className="flex items-start justify-between mb-5">
                      {isLuxury ? (
                        <span className="font-serif text-2xl md:text-3xl text-[#D4AF37] font-light">{step.num}</span>
                      ) : (
                        <span className="font-black text-4xl md:text-5xl tracking-tighter text-stroke-2 select-none">{step.num}</span>
                      )}

                      {isLuxury ? (
                        <div className="w-10 h-10 flex items-center justify-center text-neo-accent shrink-0">
                          <Icon className="w-5 h-5 stroke-[1.5px]" />
                        </div>
                      ) : (
                        <div className="border-4 border-black bg-neo-bg w-12 h-12 flex items-center justify-center shadow-neo-sm rotate-6 group-hover:-rotate-6 transition-transform duration-300 shrink-0">
                          <Icon className="w-6 h-6 stroke-[2.5px]" />
                        </div>
                      )}
                    </div>
                    
                    <h3 className={cn("text-black mb-1", isLuxury ? "text-xl md:text-2xl font-serif font-light tracking-wide" : "text-2xl md:text-3xl font-black uppercase tracking-tighter")}>
                      {step.title}
                    </h3>
                    
                    <span className={cn("block mb-4", isLuxury ? "font-sans text-[10px] tracking-[0.2em] text-[#D4AF37]" : "font-bold uppercase tracking-widest text-[10px] md:text-xs text-black/60")}>
                      {step.subtitle}
                    </span>
                    
                    <p className={cn("leading-relaxed flex-1", isLuxury ? "font-sans text-xs text-neo-muted" : "font-bold uppercase tracking-wide text-[11px] md:text-xs text-black/80")}>
                      {step.desc}
                    </p>

                    <div className={`overflow-hidden transition-all duration-400 ${isExpanded ? "max-h-40 mt-5 opacity-100" : "max-h-0 opacity-0"}`}>
                      <div className={cn("pt-4", isLuxury ? "border-t border-black/5" : "border-t-4 border-black/15")}>
                        <span className={cn("block mb-2", isLuxury ? "font-sans text-[9px] tracking-[0.2em] text-[#D4AF37]" : "font-mono text-[9px] uppercase tracking-widest text-black/45")}>
                          Deliverables
                        </span>
                        <p className={cn("leading-relaxed", isLuxury ? "font-sans text-xs text-[#1A1A1A]" : "font-bold text-[11px] uppercase tracking-wide text-black/70")}>
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className={cn("flex items-center justify-between mt-6 pt-4", isLuxury ? "border-t border-black/5" : "border-t-2 border-black/10")}>
                    <span className={cn("tracking-widest", isLuxury ? "font-sans text-[9px] text-neo-muted/65" : "font-mono text-[9px] uppercase text-black/40")}>
                      {isExpanded ? "Click to Collapse" : "Tap for Details"}
                    </span>
                    <ChevronDown className={cn("w-4 h-4 text-black/40 transition-transform duration-300 shrink-0", isLuxury ? "stroke-[1.5px]" : "stroke-[3px]", isExpanded ? "rotate-180" : "")} />
                  </div>

                  {isExpanded && (
                    isLuxury ? (
                      <div className="absolute top-4 right-4 w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse" />
                    ) : (
                      <div className="absolute -top-2 -right-2 w-5 h-5 bg-neo-accent border-2 border-black rounded-full animate-pulse" />
                    )
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {isLuxury ? (
          <div className="mt-16 md:mt-24 border-t border-black/10 pt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h4 className="font-serif text-2xl md:text-3xl text-black font-light leading-snug">Ready to Begin Phase 01?</h4>
              <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-neo-muted mt-2">Average turnaround: 2–10 weeks depending on project scope</p>
            </div>
            <a 
              href="/contact" 
              className="neo-btn flex items-center justify-center gap-4 text-xs font-medium uppercase tracking-[0.2em]"
            >
              <span>Initiate Discovery</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5px]" />
            </a>
          </div>
        ) : (
          <div className="mt-16 md:mt-20 border-4 border-black bg-neo-white p-6 md:p-8 shadow-neo-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rotate-1">
            <div>
              <h4 className="font-black text-lg md:text-2xl uppercase tracking-tighter">Ready to Begin Phase 01?</h4>
              <p className="font-bold text-xs uppercase tracking-widest text-black/60 mt-1">Average turnaround: 2–10 weeks depending on project scope</p>
            </div>
            <a href="/contact" className="neo-btn flex items-center gap-3 text-sm shrink-0">
              Initiate Discovery
              <ArrowRight className="w-5 h-5 stroke-[3px]" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

