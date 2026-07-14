



"use client";
import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { TrackCard } from "@/components/shared/TrackCard";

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

 const handleCardSelection = useCallback((idx: number) => {
  if (!emblaApi) return;
  emblaApi.scrollTo(idx);
}, [emblaApi]);

  const handleRegistration = (e: React.MouseEvent, trackTitle: string) => {
    e.stopPropagation(); // Prevents the card click from refocusing the slide
    alert(`Registering for ${trackTitle}!`); 
    // Add your routing or modal logic here
  };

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
      <div className="w-full max-w-full overflow-visible" ref={emblaRef}>
        <div className="flex w-full touch-pan-y overflow-visible">
          {TRACKS.map((track, idx) => {
            const progress = tweenValues[idx] || 0;
            const isFront = idx === selectedIndex;

            const rotationY = progress * -45; 
            const translationZ = Math.abs(progress) * -280; 
            const translationX = progress * -50; 
            const scale = 1 - Math.abs(progress) * 0.08; 

            const zIndex = isFront ? 30 : Math.max(10, 20 - Math.round(Math.abs(progress) * 10));

            return (
              <div
                key={idx}
                onClick={() => handleCardSelection(idx)}
                className="flex-shrink-0 flex-grow-0 basis-[85%] md:basis-[42%] lg:basis-[34%] px-5 overflow-visible cursor-pointer dynamic-3d-slide"
                style={{
                  transform: `rotateY(${rotationY}deg) translateZ(${translationZ}px) translateX(${translationX}px) scale(${scale})`,
                  transformStyle: "preserve-3d",
                  transition: "transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)",
                  zIndex: zIndex,
                }}
              >
                <TrackCard
                  trackNumber={track.number}
                  title={track.title}
                  description={track.description}
                  imageSrc={track.imageSrc}
                  isActive={isFront}
                  onRegisterClick={(e) => handleRegistration(e, track.title)}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}