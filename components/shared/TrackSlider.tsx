

"use client";
import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";

const TRACKS = [
  {
    number: "TRACK_01",
    title: "IUPC",
    description: "5-hour ICPC algorithmic showdown. Form squads and conquer the problem set matrix.",
    imageSrc: "/images/iupc.jpeg",
  },
  {
    number: "TRACK_02",
    title: "CTF",
    description: "Jeopardy-style offensive security. Reverse, exploit binaries, and secure the flag.",
    imageSrc: "/images/ctf.jpeg",
  },
  {
    number: "TRACK_03",
    title: "HACKATHON",
    description: "Sustained endurance product sprint. Transform architecture design concepts into production prototypes.",
    imageSrc: "/images/hackathon.png",
  }
];

export function TrackSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
    watchSlides: true,
  });

  const [tweenValues, setTweenValues] = useState<number[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const onScroll = useCallback(() => {
    if (!emblaApi) return;

    const engine = emblaApi.internalEngine();
    const scrollProgress = emblaApi.scrollProgress();

    const styles = emblaApi.scrollSnapList().map((scrollSnap, index) => {
      let diffToTarget = scrollSnap - scrollProgress;

      if (engine.options.loop) {
        engine.slideLooper.loopPoints.forEach((loopPoint) => {
          const target = loopPoint.target();
          if (loopPoint.index === index) {
            if (target === scrollSnap) diffToTarget = scrollSnap - scrollProgress;
            if (target < scrollSnap) diffToTarget = scrollSnap - scrollProgress - 1;
            if (target > scrollSnap) diffToTarget = scrollSnap - scrollProgress + 1;
          }
        });
      }
      return diffToTarget;
    });
    setTweenValues(styles);
  }, [emblaApi]);

  // High-performance direct click navigation wrapper
  const handleCardSelection = useCallback((idx: number) => {
    if (!emblaApi) return;
    emblaApi.scrollTo(idx);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onScroll();
    onSelect();
    emblaApi.on("scroll", onScroll);
    emblaApi.on("reInit", onScroll);
    emblaApi.on("select", onSelect);
  }, [emblaApi, onScroll, onSelect]);

  return (
    <section className="w-full relative flex flex-col justify-center items-center py-12 overflow-visible bg-transparent select-none">

      {/* 3D Panoramic Stage Canvas */}
      <div className="w-full max-w-full panoramic-stage overflow-visible" ref={emblaRef}>
        <div className="flex cylinder-track w-full touch-pan-y overflow-visible">
          {TRACKS.map((track, idx) => {
            const progress = tweenValues[idx] || 0;
            const isFront = idx === selectedIndex;

            // Merged High-Fidelity 3D Cylindrical Curvature Matrix Formulas
            const rotationY = progress * -45; 
            const translationZ = Math.abs(progress) * -280; 
            const translationX = progress * -50; 
            const scale = 1 - Math.abs(progress) * 0.08; 

            // Explicitly boost z-index dynamically so background cards remain physically clickable
            const zIndex = isFront ? 30 : Math.max(10, 20 - Math.round(Math.abs(progress) * 10));

            return (
              <div
                key={idx}
                // Uses explicit mouse down/up triggers to bypass Embla drag interception
                onPointerUp={() => handleCardSelection(idx)}
                className="flex-shrink-0 flex-grow-0 basis-[85%] md:basis-[42%] lg:basis-[34%] px-5 overflow-visible cursor-pointer pointer-events-auto"
                style={{
                  transform: `rotateY(${rotationY}deg) translateZ(${translationZ}px) translateX(${translationX}px) scale(${scale})`,
                  transformStyle: "preserve-3d",
                  transition: "transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
                  zIndex: zIndex,
                }}
              >
                {/* Panel Container */}
                <div className="glass-card-3d relative w-full h-[530px] rounded-none p-8 flex flex-col justify-between overflow-hidden border border-white/15 transition-all duration-500 bg-[#061426]/95 shadow-2xl">

                  {/* Structural Background Image Overlay */}
                  <div className={`absolute inset-0 z-0 transition-opacity duration-700 ${isFront ? "opacity-45" : "opacity-15"}`}>
                    <Image
                      src={track.imageSrc}
                      alt={track.title}
                      fill
                      sizes="(max-w-7xl) 100vw, 33vw"
                      loading="eager"
                      className={`object-cover transition-transform duration-700 ${isFront ? "scale-100" : "scale-105"}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030d1a] via-[#030d1a]/80 to-transparent" />
                  </div>

                  {/* Header Content & Slide-Up Red Accent Typography */}
                  <div className="relative z-10 pt-2 overflow-visible">
                    <span className={`text-[11px] font-mono tracking-[0.25em] text-amber-500 font-bold block mb-2 transition-all duration-500 ${isFront ? "-translate-y-1 opacity-60" : ""}`}>
                      // {track.number}
                    </span>
                    
                    <div className="overflow-visible py-2 block">
                      <h3 
                        className={`text-5xl md:text-6xl font-black font-sans tracking-tight uppercase transition-all duration-500 ease-out leading-none drop-shadow-2xl
                          ${isFront 
                            ? "translate-y-0 text-red-600" 
                            : "translate-y-6 text-white/90"
                          }`}
                      >
                        {track.title}
                      </h3>
                    </div>
                  </div>

                  {/* Bottom Technical Descriptive Block */}
                  <div className="relative z-10 space-y-6">
                    <p className={`text-xs md:text-sm font-mono leading-relaxed max-w-xs drop-shadow-sm transition-colors duration-500 ${isFront ? "text-slate-200" : "text-slate-400"}`}>
                      {track.description}
                    </p>

                    <div className={`inline-flex items-center text-xs font-mono font-bold tracking-widest transition-all duration-300 ${isFront ? "text-amber-400" : "text-amber-500"}`}>
                      REGISTER YOUR TEAM NOW!!
                      <span className={`ml-2 transform transition-transform duration-300 ${isFront ? "translate-x-2" : ""}`}>→</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}




