"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { projectsData } from "@/data/cms";
import { useDesignSystem } from "@/context/DesignSystemContext";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedWorkSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { design } = useDesignSystem();
  const isLuxury = design === "luxury";

  const data = projectsData;

  useEffect(() => {
    // Delay ScrollTrigger refresh slightly to allow the 700ms theme transition to settle
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 750);

    const ctx = gsap.context(() => {
      const wrapper = wrapperRef.current;
      const section = sectionRef.current;
      if (!wrapper || !section) return;

      const getScrollAmount = () => wrapper.scrollWidth - window.innerWidth;

      gsap.to(wrapper, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollAmount() * 2}`,
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });
    }, sectionRef);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, [design]);

  return (
    <div ref={containerRef}>
      <section 
        ref={sectionRef} 
        id="work" 
        className={cn(
          "overflow-hidden relative min-h-[100dvh] flex items-center transition-all duration-700",
          isLuxury 
            ? "bg-[#F9F8F6] border-b border-black/10" 
            : "bg-neo-white bg-neo-dots border-b-8 border-black"
        )}
      >
        <div className="absolute top-8 md:top-16 left-4 md:left-12 z-30">
          {isLuxury ? (
            <h2 className="text-[clamp(2.5rem,8vw,5.5rem)] font-serif font-light leading-none tracking-tight text-black">
              Selected <span className="font-serif italic text-neo-accent">Works</span>
            </h2>
          ) : (
            <h2 className="text-[clamp(2.5rem,10vw,6rem)] font-black uppercase leading-none tracking-tighter">
              <span className="inline-block border-4 border-black bg-neo-accent px-4 md:px-6 py-2 shadow-neo-md rotate-2">Selected</span>
              <br/>
              <span className="inline-block border-4 border-black bg-neo-white px-4 md:px-6 py-2 shadow-neo-md -rotate-1 mt-2">Works</span>
            </h2>
          )}
        </div>

        <div ref={wrapperRef} className="flex gap-16 md:gap-32 pl-4 md:pl-12 pt-40 md:pt-40 pb-12 w-max h-full items-center relative z-20">
          {data.map((project, index) => {
            const CardWrapper = project.isLive ? 'a' : 'div';
            const linkProps = project.isLive ? { href: project.href, target: "_blank", rel: "noopener noreferrer" } : {};

            const cardClass = isLuxury
              ? "project-card w-[80vw] md:w-[45vw] lg:w-[35vw] shrink-0 group cursor-pointer relative bg-transparent flex flex-col gap-4 block transition-all duration-700"
              : `project-card w-[85vw] md:w-[50vw] lg:w-[40vw] shrink-0 group cursor-pointer relative neo-card ${project.color} p-4 md:p-6 hover:-translate-y-4 hover:shadow-neo-xl transition-all duration-300 ${index % 2 === 0 ? '-rotate-1' : 'rotate-1'} block`;

            return (
              <CardWrapper
                key={index}
                {...linkProps as any}
                className={cardClass}
              >
                {/* Index / Badge placement */}
                {isLuxury ? (
                  <div className="flex flex-row justify-between items-center">
                    <span className="font-sans text-xs tracking-[0.2em] text-[#D4AF37] font-medium uppercase font-sans">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>
                    {project.isLive && (
                      <div className="flex items-center gap-1.5 border-b border-[#D4AF37] pb-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-neo-accent animate-pulse" />
                        <span className="font-sans text-[9px] uppercase tracking-widest text-neo-accent font-medium">Live</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="absolute -top-6 -right-6 md:-top-10 md:-right-10 z-20">
                      <div className="border-4 border-black bg-neo-white rounded-full p-4 md:p-6 shadow-neo-md rotate-12 group-hover:rotate-45 transition-transform duration-500">
                        <span className="font-black text-xl md:text-3xl">{(index + 1).toString().padStart(2, '0')}</span>
                      </div>
                    </div>

                    {project.isLive && (
                      <div className="absolute top-2 left-2 z-30 flex items-center gap-1.5 border-4 border-black bg-neo-accent px-3 py-1 shadow-neo-sm rotate-2">
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        <span className="font-black text-[10px] uppercase tracking-widest text-white">Live</span>
                      </div>
                    )}
                  </>
                )}

                {/* Project Info Block */}
                {isLuxury ? (
                  <div className="mb-3 flex flex-col gap-2">
                    <div className="flex flex-row justify-between items-baseline">
                      <h3 className="text-2xl md:text-3xl font-serif text-black group-hover:text-neo-accent transition-colors duration-500 leading-tight font-light">
                        {project.title}
                      </h3>
                      {project.isLive && <ExternalLink className="w-4 h-4 stroke-[1.2px] text-[#6C6863] group-hover:text-neo-accent transition-colors shrink-0" />}
                    </div>
                    <p className="font-sans uppercase tracking-[0.2em] text-[10px] text-neo-muted">
                      {project.category}
                    </p>
                  </div>
                ) : (
                  <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-neo-white border-4 border-black p-4 md:p-6 shadow-neo-sm">
                    <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-black">{project.title}</h3>
                    <div className="flex items-center gap-3">
                      <p className="font-bold uppercase tracking-widest text-xs md:text-sm border-4 border-black px-3 md:px-4 py-2 bg-neo-muted shadow-neo-sm -rotate-2">{project.category}</p>
                      {project.isLive && <ExternalLink className="w-5 h-5 stroke-[3px] text-black/40 group-hover:text-neo-accent transition-colors shrink-0" />}
                    </div>
                  </div>
                )}

                {/* Project Image Frame */}
                {isLuxury ? (
                  <div className="overflow-hidden w-full aspect-[4/5] relative bg-[#1D1C1A] shadow-[0_4px_24px_rgba(0,0,0,0.06)] group-hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-shadow duration-[1500ms]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 85vw, (max-width: 1024px) 50vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="overflow-hidden w-full h-[35vh] md:h-[45vh] relative border-4 border-black bg-black">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 85vw, (max-width: 1024px) 50vw, 40vw"
                      className="object-cover border-none grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                )}
              </CardWrapper>
            );
          })}
          <div className="w-[20vw] md:w-[25vw] shrink-0 opacity-0 pointer-events-none" aria-hidden="true" />
        </div>
      </section>
    </div>
  );
}

