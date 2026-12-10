"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { AWARD_ASSET, SITE_COPY } from "@/data/site-content";

export function AwardSection() {
  const { t } = useLanguage();

  return (
    <section className="relative w-full bg-[#1E352A] text-[#F5F1E6] overflow-hidden">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Editorial award story */}
        <div className="lg:col-span-6 px-6 sm:px-12 lg:px-16 py-16 lg:py-24 flex flex-col justify-center relative">
          <Sparkles
            aria-hidden="true"
            className="w-6 h-6 text-[#E5E8CE]/60 animate-twinkle mb-4"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#E5E8CE] font-medium mb-3">
              <Award className="w-4 h-4 text-[#A7BF9E]" />
              <span>{t(SITE_COPY.award.eyebrow)}</span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#FFFDF6] leading-tight text-balance">
              {t(SITE_COPY.award.heading)}
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#E5E8CE]/90 leading-relaxed text-pretty max-w-xl">
              {t(SITE_COPY.award.description)}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {SITE_COPY.award.highlights.map((item) => (
                <span
                  key={item.en}
                  className="px-4 py-2 rounded-full bg-[#789575]/30 border border-[#E5E8CE]/25 text-xs sm:text-sm text-[#FFFDF6] whitespace-nowrap"
                >
                  {t(item)}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Full-bleed edge-to-edge uncropped Award Poster */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85 }}
          className="lg:col-span-6 relative w-full overflow-hidden bg-[#1E352A] flex items-center"
        >
          <img
            src={AWARD_ASSET.src}
            alt={AWARD_ASSET.title}
            className="w-full h-auto block rounded-none border-0"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#1E352A] to-transparent pointer-events-none"
          />
        </motion.div>
      </div>
    </section>
  );
}
