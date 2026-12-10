"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarCheck2, Globe2, Heart } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import {
  BRAND_ASSETS,
  EDITORIAL_PORTRAITS,
  SITE_COPY,
} from "@/data/site-content";

export function AboutSection() {
  const { t } = useLanguage();
  const featurePortrait =
    EDITORIAL_PORTRAITS.find((p) => p.id === "editorial-img-0673") ??
    EDITORIAL_PORTRAITS[0];

  const icons = [Heart, Globe2, CalendarCheck2];

  return (
    <section
      id="about"
      className="relative w-full bg-[#F5F1E6] text-[#1E352A] overflow-hidden"
    >
      {/* Full-Bleed Unobstructed Brand Cover Showcase */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8 }}
        className="w-full overflow-hidden"
      >
        <img
          src={BRAND_ASSETS.coverHero}
          alt="Quỳnh Như Bilingual Wedding Host Chạm vào cảm xúc Kết nối đa nền văn hóa"
          className="w-full h-auto block rounded-none border-0"
        />
      </motion.div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center">
        {/* Left: Single natural-aspect uncropped full-bleed portrait (head & dress 100% intact) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-5 relative w-full overflow-hidden bg-[#EDE6D6]"
        >
          <img
            src={featurePortrait.src}
            alt="Chân dung MC Song Ngữ Quỳnh Như"
            className="w-full h-auto block rounded-none border-0"
          />
        </motion.div>

        {/* Right: Warm linen editorial story */}
        <div className="lg:col-span-7 px-6 sm:px-12 lg:px-16 py-16 lg:py-24 flex flex-col justify-center bg-[#F5F1E6]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <img
                src={BRAND_ASSETS.logoColor}
                alt="Monogram QN"
                className="h-14 w-auto object-contain"
              />
              <span className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#789575] font-semibold">
                {t(SITE_COPY.about.eyebrow)}
              </span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1E352A] leading-tight text-balance">
              {t(SITE_COPY.about.heading)}
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#2F4A3B] leading-relaxed text-pretty">
              {t(SITE_COPY.about.lead)}
            </p>

            <div className="mt-10 space-y-6">
              {SITE_COPY.about.pillars.map((pillar, idx) => {
                const Icon = icons[idx] ?? Heart;
                return (
                  <motion.div
                    key={pillar.title.en}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: idx * 0.1 }}
                    className="flex items-start gap-4 border-l-2 border-[#789575]/45 pl-5 py-1"
                  >
                    <div className="mt-0.5 flex items-center justify-center w-9 h-9 rounded-full bg-[#E5E8CE] text-[#1E352A] shrink-0">
                      <Icon className="w-4 h-4 text-[#5c7a59]" />
                    </div>
                    <div>
                      <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#1E352A] text-balance">
                        {t(pillar.title)}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-[#2F4A3B]/90 leading-relaxed text-pretty">
                        {t(pillar.body)}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-10 pt-8 border-t border-[#789575]/25 flex flex-wrap items-center gap-4">
              <a
                href="#booking"
                className="btn-shimmer inline-flex items-center px-7 py-3.5 rounded-full bg-[#1E352A] hover:bg-[#2F4A3B] text-[#FFFDF6] text-sm font-medium transition shadow-md"
              >
                {t(SITE_COPY.nav.booking)}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
