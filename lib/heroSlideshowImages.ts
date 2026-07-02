/** AI-generated hero backgrounds — compressed WebP in /public/images */
export const AI_HERO_SLIDES = [
  "/images/hero-chef.webp",
  "/images/hero-hotel.webp",
  "/images/hero-restaurant.webp",
  "/images/hero-catering.webp",
  "/images/hero-housekeeping.webp",
] as const;

const DEFAULT_HERO_SLIDE = AI_HERO_SLIDES[0];

/** Collect hero slideshow URLs — AI WebP images only (no heavy catalog/product images). */
export function collectHeroSlideshowImages(): string[] {
  return [...AI_HERO_SLIDES];
}

export { DEFAULT_HERO_SLIDE };
