"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/cms";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesSection() {
  const container = useRef<HTMLDivElement>(null);
  const data = servicesData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-item", {
        scrollTrigger: { trigger: container.current, start: "top 60%" },
        y: 40, opacity: 0, rotation: 1,
        duration: 0.4, stagger: 0.08, ease: "power2.out",
        clearProps: "all",
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} id="services" className="py-24 md:py-32 px-4 md:px-8 bg-neo-secondary border-b-8 border-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-[clamp(2.5rem,10vw,7rem)] font-black uppercase leading-none tracking-tighter mb-12 md:mb-24">
          <span className="inline-block border-4 border-black bg-neo-white px-4 md:px-6 py-2 shadow-neo-md -rotate-2">
            Core
          </span>
          <br/>
          <span className="inline-block border-4 border-black bg-neo-accent px-4 md:px-6 py-2 shadow-neo-md rotate-1 mt-2 text-white">
            Services
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-4 border-black bg-neo-white shadow-neo-lg">
          {data.map((service, index) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className={`service-item group flex items-center justify-between p-6 md:p-8 border-b-4 border-r-0 md:border-r-4 border-black last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0 hover:bg-neo-accent hover:text-white transition-colors duration-150 cursor-pointer ${index % 2 !== 0 ? 'md:border-r-0' : ''}`}
            >
              <div className="flex items-center gap-4 md:gap-6">
                <span className="font-black text-2xl md:text-4xl text-stroke-2 select-none">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-xl md:text-3xl font-black uppercase tracking-tighter">
                    {service.title}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-widest opacity-60 mt-1 hidden md:block">
                    {service.description}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-6 h-6 md:w-8 md:h-8 stroke-[4px] shrink-0 group-hover:translate-x-2 transition-transform" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
