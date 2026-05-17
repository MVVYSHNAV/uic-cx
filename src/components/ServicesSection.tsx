"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/cms";
import { useDesignSystem } from "@/context/DesignSystemContext";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection() {
  const container = useRef<HTMLDivElement>(null);
  const data = servicesData;
  const { design } = useDesignSystem();
  const isLuxury = design === "luxury";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-item", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 95%",
        },
        x: isLuxury ? 0 : -50,
        y: isLuxury ? 30 : 0,
        opacity: 0,
        duration: isLuxury ? 1.0 : 0.5,
        stagger: 0.1,
        ease: isLuxury ? "power3.out" : "power2.out",
        clearProps: "all"
      });
    }, container);
    return () => ctx.revert();
  }, [isLuxury]);

  return (
    <section 
      ref={container} 
      id="services" 
      className={cn(
        "py-24 md:py-32 px-4 md:px-8 transition-all duration-700",
        isLuxury 
          ? "bg-[#F9F8F6] border-b border-black/10 py-24 md:py-32" 
          : "bg-neo-bg border-b-8 border-black"
      )}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-24 gap-6 md:gap-8">
          {isLuxury ? (
            <h2 className="text-[clamp(2.5rem,8vw,5.5rem)] font-serif font-light leading-none tracking-tight text-black">
              Core <span className="font-serif italic text-neo-accent">Offerings</span>
            </h2>
          ) : (
            <h2 className="text-[clamp(2.5rem,10vw,7rem)] font-black uppercase leading-none tracking-tighter text-stroke-2">
              Services
            </h2>
          )}

          {isLuxury ? (
            <div className="border-b border-[#D4AF37] pb-1">
              <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-neo-muted">
                Architectural Curation / Design Systems
              </p>
            </div>
          ) : (
            <div className="border-4 border-black bg-neo-white p-4 shadow-neo-sm rotate-1">
              <p className="font-bold uppercase tracking-widest text-sm max-w-xs text-black">
                Architectural precision applied to digital products.
              </p>
            </div>
          )}
        </div>

        <div className={cn("grid grid-cols-1", isLuxury ? "gap-0 border-b border-black/10" : "gap-4 md:gap-8")}>
          {data.map((service, index) => {
            const cardClass = isLuxury
              ? "service-item flex flex-row justify-between items-center gap-4 md:gap-6 py-8 border-t border-black/10 hover:bg-[#1A1A1A]/3 px-4 transition-all duration-500"
              : `service-item group neo-card ${service.color} border-4 border-black p-4 md:p-8 cursor-pointer neo-card-hover flex flex-row justify-between items-center gap-4 md:gap-6`;
            
            const cardInner = isLuxury ? (
              <>
                <div className="flex flex-row items-center gap-6 md:gap-16 min-w-0">
                  <span className="font-sans text-xs md:text-sm tracking-[0.2em] text-[#D4AF37] font-medium shrink-0 font-sans">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif text-black group-hover:text-neo-accent transition-colors duration-500 break-words min-w-0">
                    {service.title}
                  </h3>
                </div>
                
                <div className="flex items-center justify-center shrink-0">
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6 stroke-[1px] md:stroke-[1.5px] text-[#6C6863] group-hover:text-neo-accent group-hover:translate-x-2 transition-all duration-500" />
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-row items-center gap-3 md:gap-12 min-w-0">
                  <span className="border-4 border-black bg-neo-white px-3 py-1 md:px-4 md:py-2 font-black text-base md:text-2xl shadow-neo-sm -rotate-3 group-hover:rotate-0 transition-transform shrink-0 text-black">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-black break-words min-w-0">
                    {service.title}
                  </h3>
                </div>
                
                <div className="flex items-center justify-center w-10 h-10 md:w-16 md:h-16 border-4 border-black bg-neo-white shadow-neo-sm group-hover:translate-x-2 group-hover:shadow-neo-md transition-all shrink-0">
                  <ArrowRight className="w-5 h-5 md:w-8 md:h-8 stroke-[4px] text-black" />
                </div>
              </>
            );

            return (
              <Link 
                href={`/services/${service.slug}`} 
                key={service.slug} 
                className={cn(cardClass, "no-underline block group")}
              >
                {cardInner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

