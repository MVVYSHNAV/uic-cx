"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "lucide-react";
import { testimonialsData } from "@/data/cms";

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection() {
  const container = useRef<HTMLDivElement>(null);
  const data = testimonialsData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-card", {
        scrollTrigger: { trigger: container.current, start: "top 85%" },
        y: 80, opacity: 0, rotation: 2,
        duration: 0.6, stagger: 0.2, ease: "back.out(1.2)",
        clearProps: "all",
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="py-24 md:py-32 px-4 md:px-8 bg-neo-accent border-b-8 border-black overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
        <Star className="w-64 h-64 fill-black animate-spin-slow" />
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
        {data.map((item, index) => (
          <div key={index} className={`testimonial-card relative neo-card bg-neo-white p-8 md:p-12 hover:-translate-y-2 transition-transform ${index === 0 ? '-rotate-1' : 'rotate-2 mt-0 md:mt-12'}`}>
            <div className="absolute -top-6 -left-6 border-4 border-black bg-neo-secondary w-12 h-12 flex items-center justify-center shadow-neo-sm rotate-12">
              <span className="font-black text-3xl">&quot;</span>
            </div>
            
            <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tighter leading-tight mt-4">
              {item.quote}
            </h3>
            
            <div className="mt-12 pt-8 border-t-4 border-black flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <p className="font-black uppercase tracking-widest text-lg mb-1">{item.author}</p>
                <p className="font-bold uppercase tracking-widest text-sm text-black/60 bg-neo-secondary px-2 py-1 inline-block border-2 border-black">{item.role}</p>
              </div>
              <div className="flex gap-1 mt-4 md:mt-0">
                {Array.from({ length: item.rating }).map((_, star) => (
                  <Star key={star} className="w-6 h-6 fill-neo-secondary stroke-black stroke-[3px]" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
