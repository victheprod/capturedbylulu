"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PhotoImage } from "@/components/ui/PhotoImage";
import { siteBranding } from "@/data/site";
import { siteImages, siteImageFraming } from "@/data/portfolio";

type CinematicHeroProps = {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  imageSrc?: string;
  primaryHref?: string;
  secondaryHref?: string;
};

/**
 * Homepage hero: headline stays clear of the photograph.
 * The portrait sits in an ivory gallery mount with Plate I caption
 * in the mat’s lower margin (reference: homepage redesign a8caae9).
 */
export function CinematicHero({
  eyebrow = siteBranding.eyebrow,
  title,
  subtitle,
  imageSrc = siteImages.hero,
  primaryHref = "/contact",
  secondaryHref = "/portfolio",
}: CinematicHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const heroFraming = siteImageFraming.hero;
  const mobileFraming = siteImageFraming.aboutTeaser;
  const mobileSrc = siteImages.aboutTeaser;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative z-10 bg-background pt-6 md:pt-10"
    >
      <motion.div
        className="mx-auto max-w-7xl px-6 lg:px-10"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-6 flex items-center gap-4 text-[11px] tracking-[0.32em] uppercase text-primary"
        >
          <span className="h-px w-10 bg-primary/70" aria-hidden />
          {eyebrow}
        </motion.p>

        <motion.h1
          id="hero-title"
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-4xl font-serif text-[clamp(2.85rem,8vw,5.75rem)] font-light leading-[0.98] tracking-[-0.02em] text-foreground"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-6 max-w-md text-base leading-relaxed text-foreground/60 lg:text-lg"
          >
            {subtitle}
          </motion.p>
        )}

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <Link
            href={primaryHref}
            className="group inline-flex items-center justify-center gap-2 bg-primary px-8 py-3.5 text-[11px] tracking-[0.2em] uppercase text-primary-foreground transition-colors hover:bg-[#d4b87a]"
          >
            Get an Estimate
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
          <Link
            href={secondaryHref}
            className="inline-flex items-center justify-center border border-foreground/20 px-8 py-3.5 text-[11px] tracking-[0.2em] uppercase text-foreground/70 transition-colors hover:border-primary hover:text-primary"
          >
            See the work
          </Link>
        </motion.div>
      </motion.div>

      <div className="relative mx-auto mt-10 max-w-7xl px-6 md:mt-12 lg:px-10">
        <figure
          className="hero-mount relative border border-[hsl(var(--ink))] bg-[hsl(var(--ivory))] p-2.5 pb-0 md:ml-[8%] md:max-w-[92%] md:p-4 md:pb-0"
          data-testid="hero-mount"
        >
          {/* Portrait crop on phones; landscape crop from 768px up */}
          <div className="relative aspect-[2/3] overflow-hidden md:hidden">
            <PhotoImage
              src={mobileSrc}
              alt="A woman in white against a vivid turquoise studio backdrop."
              fill
              priority
              objectPosition={mobileFraming.objectPosition}
              sizes="100vw"
            />
          </div>
          <div className="relative hidden aspect-[3/2] overflow-hidden md:block">
            <PhotoImage
              src={imageSrc}
              alt="Studio portrait photographed by Lulu"
              fill
              priority
              objectPosition={heroFraming.objectPosition}
              sizes="92vw"
            />
          </div>
          <figcaption className="flex flex-col gap-1 py-4 text-[hsl(var(--ink))] sm:flex-row sm:items-baseline sm:gap-5 md:py-5">
            <span className="font-label text-[10.5px] text-[hsl(var(--oxblood))]">
              Plate I
            </span>
            <p className="font-serif text-lg italic leading-snug">
              Studio portrait, turquoise and white fur.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
