"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  "DISCOVER",
  "STRATEGY",
  "IDENTITY",
  "EXPERIENCE",
  "DEVELOPMENT",
  "LAUNCH"
];

export default function ProcessSection() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".process-step", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 60%",
        },
        x: -50,
        opacity: 0,
        rotation: 2,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} id="process" className="py-24 md:py-32 px-4 md:px-8 bg-neo-muted border-b-8 border-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-[clamp(2.5rem,10vw,7rem)] font-black uppercase leading-none tracking-tighter mb-12 md:mb-24 text-stroke-2">
          Methodology
        </h2>

        <div className="relative ml-0 md:ml-12 border-l-8 border-black pl-8 md:pl-16">
          {steps.map((step, index) => (
            <div key={index} className="process-step relative py-8 md:py-12 group">
              {/* Connecting dot */}
              <div className="absolute top-1/2 -left-[40px] md:-left-[72px] -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 border-4 border-black bg-neo-accent rounded-full shadow-neo-sm group-hover:bg-neo-secondary transition-colors" />
              
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 bg-neo-white border-4 border-black p-6 md:p-8 shadow-neo-md -rotate-1 group-hover:rotate-1 group-hover:-translate-y-1 transition-transform">
                <span className="font-black text-2xl md:text-4xl text-stroke-2">
                  {(index + 1).toString().padStart(2, '0')}
                </span>
                <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-black">
                  {step}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
