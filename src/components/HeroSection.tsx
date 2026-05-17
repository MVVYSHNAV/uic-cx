"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, Star } from "lucide-react";
import { heroData } from "@/data/cms";

export default function HeroSection() {
  const container = useRef<HTMLDivElement>(null);
  const data = heroData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-text", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.2,
      });
      gsap.from(".hero-badge", {
        scale: 0,
        rotation: -45,
        duration: 0.6,
        ease: "back.out(1.7)",
        delay: 0.8,
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative min-h-[90vh] flex flex-col justify-center px-4 md:px-8 py-12 md:py-24 bg-neo-bg bg-neo-grid overflow-hidden border-b-8 border-black">

      {/* Decorative floating elements */}
      <div className="absolute top-20 right-10 md:right-32 hero-badge rotate-12 z-0 hidden md:block">
        <div className="border-4 border-black bg-neo-secondary p-4 shadow-neo-md">
          <Star className="w-16 h-16 fill-black stroke-[4px] text-black" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
        <div className="col-span-1 lg:col-span-9">
          <div className="inline-block border-4 border-black bg-neo-muted px-4 py-2 mb-8 hero-text -rotate-2 shadow-neo-sm">
            <span className="font-black uppercase tracking-widest text-sm md:text-base text-black">
              {data.badge}
            </span>
          </div>

          <h1 className="text-[clamp(2.5rem,10vw,8rem)] leading-[0.85] font-black tracking-tighter uppercase text-black">
            {data.titleLines.map((line, i) => {
              if (line === data.highlightWord) {
                return (
                  <span key={i} className="block hero-text text-neo-white text-stroke-2 relative inline-block rotate-1 my-2 bg-neo-accent border-4 border-black px-4 shadow-neo-md">
                    {line}
                  </span>
                );
              }
              return (
                <span key={i} className={`block hero-text ${i > 0 ? "mt-2" : ""}`}>
                  {line}
                </span>
              );
            })}
          </h1>
        </div>

        <div className="col-span-1 lg:col-span-12 mt-8 md:mt-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <p className="max-w-lg font-bold uppercase tracking-widest text-base md:text-xl leading-relaxed hero-text bg-neo-white border-4 border-black p-6 shadow-neo-md -rotate-1 text-black">
            {data.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-6 hero-text w-full sm:w-auto mt-4 md:mt-0">
            <Link href={data.ctaPrimary.url} className="neo-btn flex items-center justify-center gap-4 group text-base md:text-lg w-full sm:w-auto">
              {data.ctaPrimary.label}
              <ArrowRight className="w-6 h-6 stroke-[4px] group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href={data.ctaSecondary.url} className="neo-btn-secondary flex items-center justify-center gap-4 text-base md:text-lg w-full sm:w-auto">
              {data.ctaSecondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
