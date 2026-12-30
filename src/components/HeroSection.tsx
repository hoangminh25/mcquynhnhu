"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import {
  BRAND_ASSETS,
  CURATED_ALBUMS,
  SITE_COPY,
} from "@/data/site-content";

interface HeroSlide {
  src: string;
  alt: string;
  pos: string;
}

function pickAlbumPhoto(
  slug: string,
  idPrefix: string,
  alt: string,
  pos = "object-[center_20%]"
): HeroSlide | null {
  const album = CURATED_ALBUMS.find((a) => a.slug === slug);
  const photo = album?.photos.find((p) => p.id.startsWith(`${slug}-${idPrefix}`));
  return photo ? { src: photo.src, alt, pos } : null;
}

const MOBILE_FIRST_SLIDE: HeroSlide = {
  src: BRAND_ASSETS.aboutSquareCover,
  alt: "Quỳnh Như Bilingual Wedding Host, Chạm vào cảm xúc, Kết nối đa nền văn hoá",
  pos: "object-center",
};

const HERO_SLIDES: HeroSlide[] = [
  {
    src: BRAND_ASSETS.coverHero,
    alt: "Quỳnh Như Bilingual Wedding Host, Chạm vào cảm xúc, Kết nối đa nền văn hoá",
    pos: "object-center",
  },
  pickAlbumPhoto(
    "su-kien-cuoi-white-palace",
    "10-img-2534",
    "MC Quỳnh Như trên sân khấu tiệc cưới hoa xanh trắng tại White Palace"
  ),
  pickAlbumPhoto(
    "su-kien-cuoi-white-palace",
    "01-ballroom-1",
    "Không gian lễ cưới sang trọng White Palace"
  ),
  pickAlbumPhoto(
    "aidan-nam-phuong",
    "05-ballroom-1",
    "Tiệc cưới song ngữ Aidan & Nam Phương"
  ),
  pickAlbumPhoto(
    "mathias-yen-phuong",
    "02-2",
    "Tiệc cưới ngoài trời Mathias & Yến Phượng"
  ),
  pickAlbumPhoto(
    "ozzy-thuy-hang",
    "01-1",
    "Lễ gia tiên song ngữ Ozzy & Thuý Hằng",
    "object-[86%_20%]"
  ),
].filter((s): s is HeroSlide => Boolean(s));

export function HeroSection() {
  const { locale, t } = useLanguage();
  const [slideIndex, setSlideIndex] = useState(0);
  const slide = HERO_SLIDES[slideIndex];
  const mobileSlide = slideIndex === 0 ? MOBILE_FIRST_SLIDE : slide;


  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative w-full bg-[#1E352A] overflow-hidden"
    >
      {/* Mobile-only square 1:1 hero cover cleanly below fixed Navbar with crossfade + Ken Burns */}
      <div className="flex flex-col md:hidden w-full pt-20 bg-[#1E352A]">
        <div className="relative w-full aspect-square overflow-hidden bg-[#1E352A]">
          <AnimatePresence mode="sync">
            <motion.img
              key={mobileSlide.src}
              src={mobileSlide.src}
              alt={mobileSlide.alt}
              fetchPriority={slideIndex === 0 ? "high" : "auto"}
              decoding="async"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className={`absolute inset-0 w-full h-full object-cover ${mobileSlide.pos} animate-ken-burns rounded-none border-0`}
            />
          </AnimatePresence>
        </div>

        {/* Mobile slide dots neatly below the square cover */}
        <div className="flex items-center justify-center gap-1.5 pt-4 pb-1">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setSlideIndex(idx)}
              aria-label={`Mobile slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === slideIndex
                  ? "w-5 bg-[#FFFDF6]"
                  : "w-1.5 bg-[#FFFDF6]/45 hover:bg-[#FFFDF6]/80"
              }`}
            />
          ))}
        </div>

        <div className="px-5 pt-4 pb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#789575]/90 text-[#FFFDF6] text-xs font-medium tracking-wider uppercase shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="whitespace-nowrap">{t(SITE_COPY.hero.badge)}</span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="#booking"
              className="btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#789575] hover:bg-[#5c7a59] text-[#FFFDF6] text-sm font-medium shadow-lg transition"
            >
              <span>{t(SITE_COPY.hero.ctaPrimary)}</span>
            </a>

            <a
              href="#videos"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F5F1E6]/15 hover:bg-[#F5F1E6]/25 border border-[#E5E8CE]/45 text-[#FFFDF6] text-sm font-medium backdrop-blur-sm transition"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{t(SITE_COPY.hero.ctaSecondary)}</span>
            </a>
          </div>

          <div className="mt-7 pt-5 border-t border-[#E5E8CE]/25 grid grid-cols-3 gap-3">
            {SITE_COPY.hero.stats.map((stat, idx) => (
              <div
                key={stat.value}
                className={
                  idx > 0 ? "border-l border-[#E5E8CE]/25 pl-3" : ""
                }
              >
                <div className="font-editorial text-xl font-semibold text-[#FFFDF6] whitespace-nowrap">
                  {locale === "vi" ? stat.value : stat.valueEn}
                </div>
                <div className="text-[11px] text-[#E5E8CE]/90 mt-0.5 leading-snug text-pretty">
                  {t(stat.label)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Desktop full-bleed crossfading backdrop & F-pattern hero */}
      <div className="hidden md:flex relative w-full min-h-screen items-end overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <AnimatePresence mode="sync">
            <motion.img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              fetchPriority={slideIndex === 0 ? "high" : "auto"}
              decoding="async"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className={`absolute inset-0 w-full h-full object-cover ${slide.pos} animate-ken-burns rounded-none border-0`}
            />
          </AnimatePresence>

          {/* Dark contrast scrim for readable typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1E352A]/90 via-[#1E352A]/45 to-[#1E352A]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1E352A]/85 via-[#1E352A]/40 to-transparent"
          />
        </div>

        {/* F-pattern hero foreground */}
        <div className="relative z-10 w-full px-5 sm:px-10 lg:px-16 pb-16 pt-32">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#789575]/90 text-[#FFFDF6] text-xs sm:text-sm font-medium tracking-wider uppercase mb-5 shadow-lg backdrop-blur-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="whitespace-nowrap">{t(SITE_COPY.hero.badge)}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="text-sm sm:text-base uppercase tracking-[0.22em] text-[#E5E8CE] font-medium mb-2"
            >
              {t(SITE_COPY.hero.welcome)}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16 }}
              className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#FFFDF6] leading-[1.05] text-balance"
            >
              <span className="block whitespace-nowrap">Quỳnh Như</span>
              <span className="block italic font-normal text-[#E5E8CE]">
                Bilingual <span className="whitespace-nowrap">Wedding Host</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-5 text-lg sm:text-2xl font-editorial italic text-[#FFFDF6]/95 max-w-2xl leading-relaxed whitespace-pre-line"
            >
              &ldquo;{t(SITE_COPY.hero.quote)}&rdquo;
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.34 }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <a
                href="#booking"
                className="btn-shimmer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#789575] hover:bg-[#5c7a59] text-[#FFFDF6] text-sm sm:text-base font-medium shadow-xl transition"
              >
                <span>{t(SITE_COPY.hero.ctaPrimary)}</span>
              </a>

              <a
                href="#videos"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F5F1E6]/15 hover:bg-[#F5F1E6]/25 border border-[#E5E8CE]/45 text-[#FFFDF6] text-sm sm:text-base font-medium backdrop-blur-sm transition"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{t(SITE_COPY.hero.ctaSecondary)}</span>
              </a>
            </motion.div>

            {/* Stats bar separated by hairlines */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.44 }}
              className="mt-10 pt-6 border-t border-[#E5E8CE]/25 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl"
            >
              {SITE_COPY.hero.stats.map((stat, idx) => (
                <div
                  key={stat.value}
                  className={
                    idx > 0
                      ? "sm:border-l sm:border-[#E5E8CE]/25 sm:pl-6"
                      : ""
                  }
                >
                  <div className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FFFDF6] whitespace-nowrap">
                    {locale === "vi" ? stat.value : stat.valueEn}
                  </div>
                  <div className="text-xs sm:text-sm text-[#E5E8CE]/90 mt-1 text-pretty">
                    {t(stat.label)}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Slide dots */}
        <div className="hidden sm:flex flex-col gap-2 absolute right-8 bottom-16 z-20">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setSlideIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`w-2 rounded-full transition-all cursor-pointer ${
                idx === slideIndex
                  ? "h-7 bg-[#FFFDF6]"
                  : "h-2 bg-[#FFFDF6]/40 hover:bg-[#FFFDF6]/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
