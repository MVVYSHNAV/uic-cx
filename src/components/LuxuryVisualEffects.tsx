"use client";

import { useDesignSystem } from "@/context/DesignSystemContext";

export default function LuxuryVisualEffects() {
  const { design } = useDesignSystem();

  if (design !== "luxury") return null;

  return (
    <>
      {/* 4 Vertical Gridlines */}
      <div className="fixed inset-y-0 left-0 right-0 pointer-events-none z-0 hidden lg:grid grid-cols-12 max-w-[1600px] mx-auto px-16">
        <div className="col-start-1 w-px h-full bg-[#1A1A1A]/10" />
        <div className="col-start-4 w-px h-full bg-[#1A1A1A]/10" />
        <div className="col-start-9 w-px h-full bg-[#1A1A1A]/10" />
        <div className="col-start-13 w-px h-full bg-[#1A1A1A]/10" />
      </div>

      {/* Paper Noise Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }}
      />
    </>
  );
}
