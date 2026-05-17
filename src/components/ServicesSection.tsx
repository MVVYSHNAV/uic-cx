"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const services = [
  "Portfolio Websites",
  "Business Websites",
  "SEO Optimization",
  "Admin Dashboard Systems",
  "CMS Development",
  "Custom Web Applications",
  "NFC Business Cards"
];

const bgColors = ["bg-neo-accent", "bg-neo-secondary", "bg-neo-muted", "bg-neo-white", "bg-neo-accent", "bg-neo-secondary", "bg-neo-muted"];

export default function ServicesSection() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-item", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 95%",
        },
        x: -50,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "all"
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} id="services" className="py-24 md:py-32 px-4 md:px-8 bg-neo-bg border-b-8 border-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-24 gap-6 md:gap-8">
          <h2 className="text-[clamp(2.5rem,10vw,7rem)] font-black uppercase leading-none tracking-tighter text-stroke-2">
            Services
          </h2>
          <div className="border-4 border-black bg-neo-white p-4 shadow-neo-sm rotate-1">
            <p className="font-bold uppercase tracking-widest text-sm max-w-xs">
              Architectural precision applied to digital products.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:gap-8">
          {services.map((service, index) => {
            const isNfc = service === "NFC Business Cards";
            const cardClass = `service-item group neo-card ${bgColors[index]} border-4 border-black p-4 md:p-8 cursor-pointer neo-card-hover flex flex-row justify-between items-center gap-4 md:gap-6`;
            
            const cardInner = (
              <>
                <div className="flex flex-row items-center gap-3 md:gap-12 min-w-0">
                  <span className="border-4 border-black bg-neo-white px-3 py-1 md:px-4 md:py-2 font-black text-base md:text-2xl shadow-neo-sm -rotate-3 group-hover:rotate-0 transition-transform shrink-0">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-black break-words min-w-0">
                    {service}
                  </h3>
                </div>
                
                <div className="flex items-center justify-center w-10 h-10 md:w-16 md:h-16 border-4 border-black bg-neo-white shadow-neo-sm group-hover:translate-x-2 group-hover:shadow-neo-md transition-all shrink-0">
                  <ArrowRight className="w-5 h-5 md:w-8 md:h-8 stroke-[4px]" />
                </div>
              </>
            );

            if (isNfc) {
              return (
                <Link 
                  href="/nfc" 
                  key={index} 
                  className={`${cardClass} no-underline block`}
                >
                  {cardInner}
                </Link>
              );
            }

            return (
              <div 
                key={index} 
                className={cardClass}
              >
                {cardInner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
