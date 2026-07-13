
// @/components/shared/TrackCard.tsx
import React from "react";

interface TrackCardProps {
  trackNumber: string;
  title: string;
  description: string;
  bgImage?: string; // Optional overlay image background
}

export function TrackCard({ trackNumber, title, description }: TrackCardProps) {
  return (
    <div className="glass-panel relative w-full h-[60vh] rounded-3xl p-8 flex flex-col justify-between overflow-hidden group transition-all duration-500 hover:border-blue-500/30 hover:box-shadow-[0_0_50px_rgba(59,130,246,0.15)]">
      
      {/* Decorative Technical Grid Background Inside Card */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.01)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-60" />
      
      {/* Dynamic Glowing Accent Light behind text */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-emerald-500/10 transition-colors duration-700" />

      {/* Header section */}
      <div>
        <span className="text-xs font-mono tracking-widest text-amber-500/90 font-semibold block mb-2">
          // {trackNumber}
        </span>
        <h3 className="text-4xl md:text-5xl font-bold font-sans tracking-tight text-slate-100 uppercase">
          {title}
        </h3>
      </div>

      {/* Footer / Description section */}
      <div className="space-y-6 z-10">
        <p className="text-sm md:text-base text-slate-400 font-mono leading-relaxed max-w-sm">
          {description}
        </p>
        
        <div className="flex items-center text-xs font-mono text-amber-500 font-bold tracking-wider group-hover:text-amber-400 transition-colors cursor-pointer">
          REGISTER YOUR TEAM NOW!! <span className="ml-2 transform group-hover:translate-x-2 transition-transform">→</span>
        </div>
      </div>
    </div>
  );
}