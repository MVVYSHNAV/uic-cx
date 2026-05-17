"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "lucide-react";
import { whyUicData } from "@/data/cms";
import { useDesignSystem } from "@/context/DesignSystemContext";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export default function WhyUicSection() {
  const container = useRef<HTMLDivElement>(null);
  const data = whyUicData;
  const { design } = useDesignSystem();
  const isLuxury = design === "luxury";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".why-block", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 70%",
        },
        y: 50,
        opacity: 0,
        rotation: isLuxury ? 0 : -2,
        duration: isLuxury ? 1.0 : 0.6,
        stagger: 0.15,
        ease: isLuxury ? "power3.out" : "power2.out",
        clearProps: "all",
      });
    }, container);
    return () => ctx.revert();
  }, [isLuxury]);

  return (
    <section 
      ref={container} 
      className={cn(
        "py-24 md:py-32 px-4 md:px-8 transition-all duration-700 relative overflow-hidden",
        isLuxury 
          ? "bg-[#F9F8F6] border-b border-black/10 py-24 md:py-32" 
          : "bg-neo-bg border-b-8 border-black bg-neo-dots"
      )}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        {isLuxury ? (
          <div className="why-block">
            <div className="border-b border-[#D4AF37] pb-1 w-fit mb-6">
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-neo-accent">The Signature Difference</span>
            </div>
            <h2 className="text-[clamp(2.5rem,7vw,5rem)] font-serif font-light leading-none tracking-tight text-black">
              {data.titleLine1}<br />
              <span className="font-serif italic text-neo-accent">{data.titleLine2}</span>
            </h2>
          </div>
        ) : (
          <div className="why-block relative">
            <div className="absolute -top-8 -left-8 md:-left-12 rotate-12 z-20">
              <Star className="w-16 h-16 md:w-24 md:h-24 fill-neo-accent stroke-black stroke-[4px]" />
            </div>
            <div className="border-4 border-black bg-neo-white p-8 md:p-12 shadow-neo-lg rotate-1 relative z-10">
              <h2 className="text-[clamp(2.5rem,8vw,5rem)] font-black uppercase leading-none tracking-tighter text-black">
                {data.titleLine1}<br />
                {data.titleLine2}
              </h2>
            </div>
          </div>
        )}
        
        <div className="flex flex-col gap-12 why-block pt-8">
          {isLuxury ? (
            <div>
              <p className="text-xl md:text-2xl text-neo-muted leading-relaxed font-sans font-light">
                We don't build standard websites. We architect premium digital ecosystems that scale.
              </p>
            </div>
          ) : (
            <div className="border-4 border-black bg-neo-secondary p-6 shadow-neo-sm -rotate-1">
              <p className="font-bold uppercase tracking-widest text-lg md:text-xl leading-relaxed text-black">
                We don't build standard websites. We architect premium digital ecosystems that scale.
              </p>
            </div>
          )}
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 why-block">
            {data.stats.map((stat, i) => {
              const cardClass = isLuxury
                ? "border border-black/10 bg-[#F9F8F6] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-500"
                : `border-4 border-black bg-neo-white p-6 shadow-neo-sm hover:-translate-y-2 hover:shadow-neo-md transition-all ${i % 2 !== 0 ? "mt-0 sm:mt-12" : ""}`;

              return (
                <div key={i} className={cardClass}>
                  {isLuxury ? (
                    <span className="block text-[#D4AF37] font-serif text-2xl md:text-3xl mb-4 font-light">
                      {(i + 1).toString().padStart(2, "0")}
                    </span>
                  ) : (
                    <span className="block text-neo-accent text-stroke-2 font-black text-6xl mb-4">
                      {(i + 1).toString().padStart(2, "0")}
                    </span>
                  )}

                  <h4 
                    className={cn(
                      "mb-2",
                      isLuxury 
                        ? "font-serif text-xl text-black border-b border-black/10 pb-2 font-light" 
                        : "font-black uppercase tracking-widest text-lg border-b-4 border-black pb-2"
                    )}
                  >
                    {stat.value}
                  </h4>
                  
                  <p 
                    className={cn(
                      "leading-relaxed",
                      isLuxury 
                        ? "font-sans text-[10px] uppercase tracking-wider text-neo-muted" 
                        : "font-bold uppercase tracking-widest text-sm leading-loose"
                    )}
                  >
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

