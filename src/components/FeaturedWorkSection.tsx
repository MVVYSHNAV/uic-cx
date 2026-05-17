"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Aura Systems",
    category: "Identity & Engineering",
    image: "/project_one.png",
    color: "bg-neo-secondary"
  },
  {
    title: "Nexus Labs",
    category: "Motion Experience",
    image: "/project_two.png",
    color: "bg-neo-accent"
  },
  {
    title: "Void Digital",
    category: "Brand Strategy",
    image: "/project_one.png",
    color: "bg-neo-muted"
  }
];

export default function FeaturedWorkSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
          end: () => `+=${getScrollAmount() * 1.5}`,
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      <section ref={sectionRef} id="work" className="bg-neo-white bg-neo-dots border-b-8 border-black overflow-hidden relative min-h-[100dvh] flex items-center">
        
        <div className="absolute top-8 md:top-16 left-4 md:left-12 z-30">
          <h2 className="text-[clamp(2.5rem,10vw,6rem)] font-black uppercase leading-none tracking-tighter">
            <span className="inline-block border-4 border-black bg-neo-accent px-4 md:px-6 py-2 shadow-neo-md rotate-2">
              Selected
            </span>
            <br/>
            <span className="inline-block border-4 border-black bg-neo-white px-4 md:px-6 py-2 shadow-neo-md -rotate-1 mt-2">
              Works
            </span>
          </h2>
        </div>

        {/* 
          w-max ensures the flex container grows to fit its children horizontally.
          pl-4 md:pl-12 matches the starting offset of the title.
        */}
        <div ref={wrapperRef} className="flex gap-16 md:gap-32 pl-4 md:pl-12 pt-40 md:pt-40 pb-12 w-max h-full items-center relative z-20">
          {projects.map((project, index) => (
            <div key={index} className={`project-card w-[85vw] md:w-[50vw] lg:w-[40vw] shrink-0 group cursor-pointer relative neo-card ${project.color} p-4 md:p-6 hover:-translate-y-4 hover:shadow-neo-xl transition-all duration-300 ${index % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}>
              <div className="absolute -top-6 -right-6 md:-top-10 md:-right-10 z-20">
                <div className="border-4 border-black bg-neo-white rounded-full p-4 md:p-6 shadow-neo-md rotate-12 group-hover:rotate-45 transition-transform duration-500">
                  <span className="font-black text-xl md:text-3xl">{(index + 1).toString().padStart(2, '0')}</span>
                </div>
              </div>
              
              <div className="overflow-hidden w-full h-[35vh] md:h-[45vh] relative border-4 border-black bg-black">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 85vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover border-none grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
              
              <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-neo-white border-4 border-black p-4 md:p-6 shadow-neo-sm">
                <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-black">
                  {project.title}
                </h3>
                <p className="font-bold uppercase tracking-widest text-xs md:text-sm border-4 border-black px-3 md:px-4 py-2 bg-neo-muted shadow-neo-sm -rotate-2">
                  {project.category}
                </p>
              </div>
            </div>
          ))}

          {/* 
            SPACER: This empty div ensures there is padding at the very end of the horizontal scroll,
            forcing wrapper.scrollWidth to account for this extra space. This solves the issue
            where the final element is cut off at the edge of the screen.
          */}
          <div className="w-[4vw] md:w-[12vw] shrink-0 opacity-0 pointer-events-none" aria-hidden="true" />
        </div>
      </section>
    </div>
  );
}
