"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function WhyUicSection() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".why-block", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 70%",
        },
        y: 50,
        opacity: 0,
        rotation: -2,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="py-24 md:py-32 px-4 md:px-8 bg-neo-bg border-b-8 border-black bg-neo-dots">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        <div className="why-block relative">
          <div className="absolute -top-8 -left-8 md:-left-12 rotate-12 z-20">
            <Star className="w-16 h-16 md:w-24 md:h-24 fill-neo-accent stroke-black stroke-[4px]" />
          </div>
          <div className="border-4 border-black bg-neo-white p-8 md:p-12 shadow-neo-lg rotate-1 relative z-10">
            <h2 className="text-[clamp(2.5rem,8vw,5rem)] font-black uppercase leading-none tracking-tighter text-black">
              A Digital Identity<br />
              Architecture Studio.
            </h2>
          </div>
        </div>
        
        <div className="flex flex-col gap-12 why-block pt-8">
          <div className="border-4 border-black bg-neo-secondary p-6 shadow-neo-sm -rotate-1">
            <p className="font-bold uppercase tracking-widest text-lg md:text-xl leading-relaxed text-black">
              We don't build standard websites. We architect premium digital ecosystems that scale.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 why-block">
            <div className="border-4 border-black bg-neo-white p-6 shadow-neo-sm hover:-translate-y-2 hover:shadow-neo-md transition-all">
              <span className="block text-neo-accent text-stroke-2 font-black text-6xl mb-4">01</span>
              <h4 className="font-black uppercase tracking-widest text-lg mb-2 border-b-4 border-black pb-2">Strategy First</h4>
              <p className="font-bold uppercase tracking-widest text-sm leading-loose">Deep brand understanding before any visual execution.</p>
            </div>
            <div className="border-4 border-black bg-neo-white p-6 shadow-neo-sm hover:-translate-y-2 hover:shadow-neo-md transition-all mt-0 sm:mt-12">
              <span className="block text-neo-accent text-stroke-2 font-black text-6xl mb-4">02</span>
              <h4 className="font-black uppercase tracking-widest text-lg mb-2 border-b-4 border-black pb-2">Engineering</h4>
              <p className="font-bold uppercase tracking-widest text-sm leading-loose">Performance-focused architecture for seamless scaling.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
