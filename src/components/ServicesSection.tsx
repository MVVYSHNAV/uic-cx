"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  "Smart Identity Experiences",
  "Website Engineering",
  "Motion Experiences",
  "CMS Platforms",
  "Product Design"
];

const bgColors = ["bg-neo-accent", "bg-neo-secondary", "bg-neo-muted", "bg-neo-white", "bg-neo-accent"];

export default function ServicesSection() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-item", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 75%",
        },
        x: -50,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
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

        <div className="grid grid-cols-1 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`service-item group neo-card ${bgColors[index]} border-4 border-black p-6 md:p-8 cursor-pointer neo-card-hover flex flex-col md:flex-row justify-between items-start md:items-center gap-6`}
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12">
                <span className="border-4 border-black bg-neo-white px-4 py-2 font-black text-xl md:text-2xl shadow-neo-sm -rotate-3 group-hover:rotate-0 transition-transform">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <h3 className="text-3xl md:text-6xl font-black uppercase tracking-tighter text-black">
                  {service}
                </h3>
              </div>
              
              <div className="flex items-center justify-center w-16 h-16 border-4 border-black bg-neo-white shadow-neo-sm group-hover:translate-x-2 group-hover:shadow-neo-md transition-all">
                <ArrowRight className="w-8 h-8 stroke-[4px]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
