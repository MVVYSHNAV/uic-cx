"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function PhilosophySection() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".philosophy-block", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 75%",
        },
        y: 80,
        opacity: 0,
        rotation: 2,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} id="about" className="py-24 md:py-32 px-4 md:px-8 bg-neo-white border-b-8 border-black relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-5 pointer-events-none">
        <Star className="w-96 h-96 fill-black animate-spin-slow" />
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
        <div className="col-span-1 md:col-span-12 lg:col-span-9 z-10">
          <h2 className="text-[clamp(2rem,8vw,6rem)] font-black uppercase leading-[0.9] tracking-tighter philosophy-block">
            <span className="block border-4 border-black bg-neo-secondary p-2 md:p-4 shadow-neo-md -rotate-1 mb-2 md:mb-4 w-fit">
              Identity is not
            </span>
            <span className="block ml-0 md:ml-12 border-4 border-black bg-neo-white p-2 md:p-4 shadow-neo-md rotate-1 mb-2 md:mb-4 w-fit">
              a logo.
            </span>
            <span className="block ml-0 md:ml-24 border-4 border-black bg-neo-accent p-2 md:p-4 shadow-neo-md -rotate-2 w-fit text-white">
              It is the entire experience.
            </span>
          </h2>
        </div>
        
        <div className="col-span-1 md:col-span-12 lg:col-span-8 lg:col-start-5 mt-12 md:mt-20 philosophy-block">
          <div className="border-4 border-black bg-neo-muted p-8 md:p-12 shadow-neo-lg rotate-1">
            <p className="font-bold uppercase tracking-widest text-lg md:text-2xl leading-relaxed text-black mb-8">
              We architect premium digital ecosystems that communicate confidence and innovation. From web platforms to NFC-powered Smart Identity Experiences, every interaction is calculated and undeniable.
            </p>
            <div className="flex justify-start">
              <Link href="/about" className="neo-btn px-6 py-3 text-sm flex items-center gap-3">
                Know More
                <ArrowRight className="w-4 h-4 stroke-[3px]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
