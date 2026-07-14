
// // @/components/shared/TrackCard.tsx
// import React from "react";
// import Image from "next/image";

// interface TrackCardProps {
//   trackNumber: string;
//   title: string;
//   description: string;
//   imageSrc: string;
//   isActive: boolean;
//   onRegisterClick: (e: React.MouseEvent) => void;
// }

// export function TrackCard({
//   trackNumber,
//   title,
//   description,
//   imageSrc,
//   isActive,
//   onRegisterClick,
// }: TrackCardProps) {
//   return (
//     <div className="relative w-full h-[530px] p-8 flex flex-col justify-between overflow-hidden border border-white/15 bg-[#061426]/95 shadow-2xl transition-all duration-500">
      
//       {/* Structural Background Image Overlay */}
//       <div className={`absolute inset-0 z-0 transition-opacity duration-700 ${isActive ? "opacity-45" : "opacity-15"}`}>
//         <Image
//           src={imageSrc}
//           alt={title}
//           fill
//           sizes="(max-w-7xl) 100vw, 33vw"
//           loading="eager"
//           className={`object-cover transition-transform duration-700 ${isActive ? "scale-100" : "scale-105"}`}
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-[#030d1a] via-[#030d1a]/80 to-transparent" />
//       </div>

//       {/* Decorative Technical Grid Background Inside Card */}
//       <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.01)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-60" />
      
//       {/* Dynamic Glowing Accent Light */}
//       <div className={`absolute -top-24 -left-24 w-48 h-48 rounded-full blur-[80px] pointer-events-none transition-colors duration-700 ${isActive ? "bg-emerald-500/10" : "bg-blue-500/10"}`} />

//       {/* Header section */}
//       <div className="relative z-10 pt-2 overflow-visible">
//         <span className={`text-[11px] font-mono tracking-[0.25em] text-amber-500 font-bold block mb-2 transition-all duration-500 ${isActive ? "-translate-y-1 opacity-60" : ""}`}>
//           // {trackNumber}
//         </span>
//         <div className="overflow-visible py-2 block">
//           <h3 
//   style={{
//     fontFamily: "var(--font-display)",
//               textShadow: isActive ? "var(--shadow-glow-text)" : "none",
   
//   }}
//   className={`text-4xl md:text-5xl font-black uppercase transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] leading-none select-none
//     ${isActive 
//       ? "translate-y-0 text-red-500 tracking-widest scale-100 opacity-100" 
//       : "translate-y-4 text-white/40 tracking-normal scale-95 opacity-50"
//     }`}
// >
//   {title}
// </h3>
//         </div>
//       </div>

//       {/* Footer / Description section */}
//       <div className="relative z-10 space-y-6">
//         <p className={`text-xs md:text-sm font-mono leading-relaxed max-w-xs drop-shadow-sm transition-colors duration-500 ${isActive ? "text-slate-200" : "text-slate-400"}`}>
//           {description}
//         </p>
        
//         <button
//           onClick={onRegisterClick}
//           className={`inline-flex items-center text-xs font-mono font-bold tracking-widest transition-all duration-300 cursor-pointer hover:underline ${isActive ? "text-amber-400" : "text-amber-500"}`}
//         >
//           REGISTER YOUR TEAM NOW!! 
//           <span className={`ml-2 transform transition-transform duration-300 ${isActive ? "translate-x-2" : ""}`}>→</span>
//         </button>
//       </div>
//     </div>
//   );
// }

// @/components/shared/TrackCard.tsx
import React from "react";
import Image from "next/image";

interface TrackCardProps {
  trackNumber: string;
  title: string;
  description: string;
  imageSrc: string;
  isActive: boolean;
  onRegisterClick: (e: React.MouseEvent) => void;
}

export function TrackCard({
  trackNumber,
  title,
  description,
  imageSrc,
  isActive,
  onRegisterClick,
}: TrackCardProps) {
  return (
    <div className="relative w-full h-[530px] p-8 flex flex-col justify-between overflow-hidden border border-white/15 bg-[#061426]/95 shadow-2xl transition-all duration-500">
      
      {/* Structural Background Image Overlay */}
      <div className={`absolute inset-0 z-0 transition-opacity duration-700 ${isActive ? "opacity-45" : "opacity-15"}`}>
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="(max-w-7xl) 100vw, 33vw"
          loading="eager"
          className={`object-cover transition-transform duration-700 ${isActive ? "scale-100" : "scale-105"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030d1a] via-[#030d1a]/80 to-transparent" />
      </div>

      {/* Decorative Technical Grid Background Inside Card */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.01)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-60" />
      
      {/* Dynamic Glowing Accent Light */}
      <div className={`absolute -top-24 -left-24 w-48 h-48 rounded-full blur-[80px] pointer-events-none transition-colors duration-700 ${isActive ? "bg-emerald-500/10" : "bg-blue-500/10"}`} />

      {/* Header section with placeholder height preserving layout */}
      <div className="relative z-10 pt-2 overflow-visible">
        <span className={`text-[11px] font-mono tracking-[0.25em] text-amber-500 font-bold block mb-2 transition-all duration-500 ${isActive ? "-translate-y-1 opacity-60" : ""}`}>
          // {trackNumber}
        </span>
        <div className="relative h-16 w-full flex items-center overflow-visible">
          {/* Active Centered Header (Animate directly to middle of card) */}
        <h3 
  style={{
    fontFamily: "var(--font-geist-pixel)",
    textShadow: isActive ? "var(--shadow-glow-text)" : "none",
  }}
  className={`absolute uppercase transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] leading-none select-none text-center whitespace-nowrap left-1/2 -translate-x-1/2 origin-center
    ${isActive 
      ? "text-5xl md:text-6xl text-red-600 tracking-widest scale-110 top-[180px] z-20 pointer-events-none" 
      : "text-4xl md:text-5xl text-white/50 tracking-normal scale-100 top-0 z-10"
    }`}
>
  {title}
</h3>
        </div>
      </div>

      {/* Bottom Technical Descriptive Block */}
      <div className="relative z-10 space-y-6">
        {/* Subtitle / text shifts away slightly on active center-hit to avoid overlay conflicts */}
        <p className={`text-xs md:text-sm font-mono leading-relaxed max-w-xs drop-shadow-sm transition-all duration-500 ${isActive ? "text-slate-200 opacity-90 translate-y-2" : "text-slate-400 opacity-100 translate-y-0"}`}>
          {description}
        </p>
        
        <button
          onClick={onRegisterClick}
          className={`inline-flex items-center text-xs font-mono font-bold tracking-widest transition-all duration-300 cursor-pointer hover:underline ${isActive ? "text-amber-400" : "text-amber-500"}`}
        >
          REGISTER YOUR TEAM NOW!! 
          <span className={`ml-2 transform transition-transform duration-300 ${isActive ? "translate-x-2" : ""}`}>→</span>
        </button>
      </div>
    </div>
  );
}