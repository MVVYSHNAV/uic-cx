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
  }
];

export default function FeaturedWorkSection() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".project-card").forEach((card: any) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
          },
          y: 50,
          opacity: 0,
          rotation: -2,
          duration: 0.6,
          ease: "power2.out"
        });
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} id="work" className="py-24 md:py-32 px-4 md:px-8 bg-neo-white bg-neo-dots border-b-8 border-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-[clamp(4rem,7vw,7rem)] font-black uppercase leading-none tracking-tighter mb-16 md:mb-24 text-center">
          <span className="inline-block border-4 border-black bg-neo-accent px-6 py-2 shadow-neo-md rotate-2">
            Selected Works
          </span>
        </h2>

        <div className="flex flex-col gap-24">
          {projects.map((project, index) => (
            <div key={index} className={`project-card group cursor-pointer relative neo-card ${project.color} p-4 md:p-8 hover:-translate-y-4 hover:shadow-neo-xl transition-all duration-300 ${index % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}>
              <div className="absolute -top-6 -right-6 md:-top-10 md:-right-10 z-20">
                <div className="border-4 border-black bg-neo-white rounded-full p-4 md:p-8 shadow-neo-md rotate-12 group-hover:rotate-45 transition-transform duration-500">
                  <span className="font-black text-xl md:text-3xl">{(index + 1).toString().padStart(2, '0')}</span>
                </div>
              </div>
              
              <div className="overflow-hidden w-full h-[50vh] md:h-[70vh] relative border-4 border-black bg-black">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover border-none grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
              
              <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-neo-white border-4 border-black p-6 shadow-neo-sm">
                <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-black">
                  {project.title}
                </h3>
                <p className="font-bold uppercase tracking-widest text-sm border-4 border-black px-4 py-2 bg-neo-muted shadow-neo-sm -rotate-2">
                  {project.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
