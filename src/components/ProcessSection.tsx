"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Target, Fingerprint, Sparkles, Code, Rocket, ArrowRight, ChevronDown } from "lucide-react";
import { processData } from "@/data/cms";

gsap.registerPlugin(ScrollTrigger);

// Icon resolver — maps string names from CMS to Lucide components
const iconMap: Record<string, any> = { Search, Target, Fingerprint, Sparkles, Code, Rocket };

export default function ProcessSection() {
  const container = useRef<HTMLDivElement>(null);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);
  const data = processData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".process-title", {
        scrollTrigger: { trigger: container.current, start: "top 75%" },
        y: 60, opacity: 0, duration: 0.8, ease: "power3.out", clearProps: "all",
      });
      gsap.from(".process-step", {
        scrollTrigger: { trigger: ".process-grid", start: "top 80%" },
        y: 80, opacity: 0, rotation: 3,
        duration: 0.6, stagger: 0.12, ease: "back.out(1.2)", clearProps: "all",
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} id="process" className="py-24 md:py-32 px-4 md:px-8 bg-neo-muted border-b-8 border-black relative overflow-hidden">
      <div className="absolute top-16 right-12 font-black text-[15rem] leading-none tracking-tighter text-black/[0.03] uppercase select-none pointer-events-none hidden xl:block">
        {String(data.length).padStart(2, "0")}
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="process-title mb-16 md:mb-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b-4 border-black pb-8">
            <div>
              <span className="inline-block border-4 border-black bg-neo-accent px-4 py-2 font-black uppercase tracking-widest text-xs -rotate-2 shadow-neo-sm mb-4 text-white">How We Work</span>
              <h2 className="text-[clamp(2.5rem,8vw,6rem)] font-black uppercase leading-[0.85] tracking-tighter text-black">
                Build<br />
                <span className="text-neo-white text-stroke-2 relative inline-block rotate-1 bg-black px-4 py-1 shadow-neo-md">Methodology</span>
              </h2>
            </div>
            <p className="max-w-sm font-bold uppercase tracking-widest text-xs md:text-sm text-black/70 md:text-right">
              {data.length} precision-engineered phases that transform concepts into sovereign digital identities.
            </p>
          </div>
        </div>

        <div className="process-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
          {data.map((step, index) => {
            const Icon = iconMap[step.icon] || Code;
            const isExpanded = expandedStep === index;

            return (
              <div key={index} className={`process-step group cursor-pointer ${step.rotation}`} onClick={() => setExpandedStep(isExpanded ? null : index)}>
                <div className={`relative border-4 border-black ${step.color} p-6 md:p-8 shadow-neo-md transition-all duration-300 h-full flex flex-col ${isExpanded ? "shadow-neo-lg -translate-y-2 rotate-0" : "group-hover:-translate-y-1 group-hover:shadow-neo-lg"}`}>
                  <div className="flex items-start justify-between mb-5">
                    <span className="font-black text-4xl md:text-5xl tracking-tighter text-stroke-2 select-none">{step.num}</span>
                    <div className="border-4 border-black bg-neo-bg w-12 h-12 flex items-center justify-center shadow-neo-sm rotate-6 group-hover:-rotate-6 transition-transform duration-300 shrink-0">
                      <Icon className="w-6 h-6 stroke-[2.5px]" />
                    </div>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-black mb-1">{step.title}</h3>
                  <span className="block font-bold uppercase tracking-widest text-[10px] md:text-xs text-black/60 mb-4">{step.subtitle}</span>
                  <p className="font-bold uppercase tracking-wide text-[11px] md:text-xs leading-relaxed text-black/80 flex-1">{step.desc}</p>

                  <div className={`overflow-hidden transition-all duration-400 ${isExpanded ? "max-h-40 mt-5 opacity-100" : "max-h-0 opacity-0"}`}>
                    <div className="border-t-4 border-black/15 pt-4">
                      <span className="block font-mono text-[9px] uppercase tracking-widest text-black/45 mb-2">Deliverables</span>
                      <p className="font-bold text-[11px] uppercase tracking-wide text-black/70 leading-relaxed">{step.detail}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-5 pt-4 border-t-2 border-black/10">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-black/40">{isExpanded ? "Click to Collapse" : "Tap for Details"}</span>
                    <ChevronDown className={`w-4 h-4 stroke-[3px] text-black/40 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                  </div>

                  {isExpanded && <div className="absolute -top-2 -right-2 w-5 h-5 bg-neo-accent border-2 border-black rounded-full animate-pulse" />}
                </div>
              </div>
            );
          })}
        </div>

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
      </div>
    </section>
  );
}
