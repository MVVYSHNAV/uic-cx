"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "lucide-react";
import { testimonialsData } from "@/data/cms";
import { useDesignSystem } from "@/context/DesignSystemContext";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection() {
  const container = useRef<HTMLDivElement>(null);
  const data = testimonialsData;
  const { design } = useDesignSystem();
  const isLuxury = design === "luxury";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-card", {
        scrollTrigger: { trigger: container.current, start: "top 85%" },
        y: 80, 
        opacity: 0, 
        rotation: isLuxury ? 0 : 2,
        duration: isLuxury ? 1.0 : 0.6, 
        stagger: 0.2, 
        ease: isLuxury ? "power3.out" : "back.out(1.2)",
        clearProps: "all",
      });
    }, container);
    return () => ctx.revert();
  }, [isLuxury]);

  return (
    <section 
      ref={container} 
      className={cn(
        "py-24 md:py-32 px-4 md:px-8 overflow-hidden relative transition-all duration-700",
        isLuxury 
          ? "bg-[#EBE5DE]/35 border-b border-black/10" 
          : "bg-neo-accent border-b-8 border-black"
      )}
    >
      {!isLuxury && (
        <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
          <Star className="w-64 h-64 fill-black animate-spin-slow" />
        </div>
      )}
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
        {data.map((item, index) => {
          const cardClass = isLuxury
            ? cn(
                "testimonial-card relative bg-[#F9F8F6] p-8 md:p-12 border border-black/5 border-l-4 border-l-[#D4AF37] shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-500",
                index === 0 ? "mt-0" : "mt-0 md:mt-12"
              )
            : `testimonial-card relative neo-card bg-neo-white p-8 md:p-12 hover:-translate-y-2 transition-transform ${index === 0 ? '-rotate-1' : 'rotate-2 mt-0 md:mt-12'}`;

          return (
            <div key={index} className={cardClass}>
              {!isLuxury && (
                <div className="absolute -top-6 -left-6 border-4 border-black bg-neo-secondary w-12 h-12 flex items-center justify-center shadow-neo-sm rotate-12">
                  <span className="font-black text-3xl">&quot;</span>
                </div>
              )}
              
              {isLuxury ? (
                <h3 className="text-xl md:text-2xl font-serif text-black leading-relaxed font-light italic mt-2">
                  &ldquo;{item.quote}&rdquo;
                </h3>
              ) : (
                <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tighter leading-tight mt-4">
                  {item.quote}
                </h3>
              )}
              
              <div 
                className={cn(
                  "mt-12 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4",
                  isLuxury ? "border-t border-black/5" : "border-t-4 border-black"
                )}
              >
                <div>
                  {isLuxury ? (
                    <>
                      <p className="font-serif text-lg text-black font-light leading-none">{item.author}</p>
                      <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mt-2 font-medium">{item.role}</p>
                    </>
                  ) : (
                    <>
                      <p className="font-black uppercase tracking-widest text-lg mb-1">{item.author}</p>
                      <p className="font-bold uppercase tracking-widest text-sm text-black/60 bg-neo-secondary px-2 py-1 inline-block border-2 border-black">{item.role}</p>
                    </>
                  )}
                </div>
                <div className="flex gap-1 mt-4 md:mt-0">
                  {Array.from({ length: item.rating }).map((_, star) => (
                    isLuxury ? (
                      <Star key={star} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37] shrink-0" />
                    ) : (
                      <Star key={star} className="w-6 h-6 fill-neo-secondary stroke-black stroke-[3px]" />
                    )
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

