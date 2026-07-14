// @/components/shared/SponsorBand.jsx

const SPONSORS = [
  { name: "Vercel", logo: "▲" },
  { name: "Supabase", logo: "⚡" },
  { name: "MongoDB", logo: "🍃" },
  { name: "Tailwind", logo: "💧" },
  { name: "Stripe", logo: "💳" },
  { name: "GitHub", logo: "🐙" },
];

export function SponsorBand() {
  return (
    <div className="w-full bg-black/40 border-y border-white/10 backdrop-blur-md py-6 overflow-hidden relative flex select-none">
      {/* Gradient overlays to fade out the edges */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      {/* Track 1 */}
      <div className="flex gap-16 animate-marquee-reverse whitespace-nowrap min-w-full justify-around shrink-0">
        {SPONSORS.map((sponsor, idx) => (
          <div key={`track1-${idx}`} className="flex items-center gap-3 text-white/50 hover:text-white/90 transition-colors duration-300 cursor-pointer">
            <span className="text-2xl font-bold">{sponsor.logo}</span>
            <span className="text-sm font-semibold tracking-wider uppercase">{sponsor.name}</span>
          </div>
        ))}
      </div>

      {/* Track 2 (Duplicate for seamless infinite looping) */}
      <div className="flex gap-16 animate-marquee-reverse whitespace-nowrap min-w-full justify-around shrink-0" aria-hidden="true">
        {SPONSORS.map((sponsor, idx) => (
          <div key={`track2-${idx}`} className="flex items-center gap-3 text-white/50 hover:text-white/90 transition-colors duration-300 cursor-pointer">
            <span className="text-2xl font-bold">{sponsor.logo}</span>
            <span className="text-sm font-semibold tracking-wider uppercase">{sponsor.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}