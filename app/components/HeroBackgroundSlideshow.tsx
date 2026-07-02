"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const SLIDE_MS = 5500;

type HeroBackgroundSlideshowProps = {
  images: string[];
};

export default function HeroBackgroundSlideshow({
  images,
}: HeroBackgroundSlideshowProps) {
  const slides = images.length > 0 ? images : [];
  const [index, setIndex] = useState(0);
  const [mountedSlides, setMountedSlides] = useState<Set<number>>(() => new Set([0]));

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length === 0) return;
    setMountedSlides((prev) => {
      const next = new Set(prev);
      next.add(index);
      next.add((index + 1) % slides.length);
      return next;
    });
  }, [index, slides.length]);

  const visibleSlides = useMemo(
    () => slides.map((src, i) => ({ src, i })).filter(({ i }) => mountedSlides.has(i)),
    [slides, mountedSlides],
  );

  if (slides.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {visibleSlides.map(({ src, i }) => (
        <div
          key={`${src}-${i}`}
          className={`hero-slide absolute inset-0 ${i === index ? "hero-slide-active" : ""}`}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="100vw"
            quality={72}
            priority={i === 0}
            className="hero-slide-img object-cover"
          />
        </div>
      ))}

      {slides.length > 1 ? (
        <div className="absolute bottom-20 left-1/2 z-[1] hidden -translate-x-1/2 gap-1.5 sm:bottom-6 sm:flex md:bottom-8">
          {slides.map((src, i) => (
            <button
              key={`dot-${src}-${i}`}
              type="button"
              aria-label={`Show slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-6 bg-primary shadow-[0_0_10px_rgba(161,250,255,0.6)]"
                  : "w-1.5 bg-white/35 hover:bg-white/55"
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
