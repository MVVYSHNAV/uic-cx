"use client";

import { useDesignSystem } from "@/context/DesignSystemContext";
import { Sparkles, Compass } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DesignToggle() {
  const { design, toggleDesign } = useDesignSystem();

  return (
    <div className="fixed bottom-6 right-6 z-50 transition-all duration-500">
      {design === "brutalist" ? (
        <button
          onClick={toggleDesign}
          className={cn(
            "flex items-center gap-2 px-5 py-3 font-black text-xs uppercase tracking-wider",
            "border-4 border-black bg-neo-secondary text-black shadow-[4px_4px_0px_0px_#000]",
            "hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_#000]",
            "active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
            "transition-all duration-100 cursor-pointer -rotate-2 hover:rotate-0"
          )}
          title="Switch to Luxury Editorial Design"
        >
          <Sparkles className="w-4 h-4 stroke-[3px]" />
          <span>Switch to Luxury Mode</span>
        </button>
      ) : (
        <button
          onClick={toggleDesign}
          className={cn(
            "flex items-center gap-2 px-6 py-3.5 font-medium text-[10px] uppercase tracking-[0.25em]",
            "border border-[#1A1A1A] bg-[#F9F8F6] text-[#1A1A1A]",
            "hover:bg-[#1A1A1A] hover:text-[#F9F8F6]",
            "transition-all duration-500 ease-out cursor-pointer",
            "font-sans"
          )}
          title="Switch to Neo-Brutalist Design"
        >
          <Compass className="w-3.5 h-3.5 animate-pulse" />
          <span>Return to Brutalist Mode</span>
        </button>
      )}
    </div>
  );
}
