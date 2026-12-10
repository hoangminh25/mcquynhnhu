"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { SITE_COPY, WEDDING_SERVICES, type WeddingService } from "@/data/site-content";

type ServicePhoto = WeddingService["photos"][number];

function splitBalancedColumns(photos: ServicePhoto[]): [ServicePhoto[], ServicePhoto[]] {
  const n = photos.length;
  if (n <= 1) return [photos, []];
  if (n === 2) return [[photos[0]], [photos[1]]];

  const totalHeight = photos.reduce(
    (sum, p) => sum + p.height / Math.max(p.width, 1),
    0
  );
  let bestMask = 1;
  let bestDiff = Infinity;

  const limit = 1 << n;
  for (let mask = 1; mask < limit - 1; mask += 2) {
    let col1Height = 0;
    for (let i = 0; i < n; i += 1) {
      if ((mask & (1 << i)) !== 0) {
        const p = photos[i];
        col1Height += p.height / Math.max(p.width, 1);
      }
    }
    const diff = Math.abs(totalHeight - 2 * col1Height);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestMask = mask;
    }
  }

  const col1: ServicePhoto[] = [];
  const col2: ServicePhoto[] = [];
  for (let i = 0; i < n; i += 1) {
    if ((bestMask & (1 << i)) !== 0) {
      col1.push(photos[i]);
    } else {
      col2.push(photos[i]);
    }
  }
  return [col1, col2];
}

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="w-full overflow-hidden">
      {/* Section Title Strip */}
      <div className="w-full bg-[#EDE6D6] px-6 sm:px-12 lg:px-16 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#5c7a59] font-semibold mb-3">
            <Sparkles className="w-4 h-4" />
            <span>{t(SITE_COPY.servicesSection.eyebrow)}</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#1E352A] leading-tight text-balance">
            {t(SITE_COPY.servicesSection.heading)}
          </h2>
        </div>
      </div>

      {/* 4 Full-Bleed Alternating Service Bands */}
      {WEDDING_SERVICES.map((service, idx) => {
        const isReversed = idx % 2 === 1;
        const themeClasses =
          service.theme === "forest"
            ? "bg-[#1E352A] text-[#F5F1E6]"
            : service.theme === "sageCream"
            ? "bg-[#E5E8CE] text-[#1E352A]"
            : "bg-[#F5F1E6] text-[#1E352A]";

        const subtitleColor =
          service.theme === "forest" ? "text-[#E5E8CE]" : "text-[#5c7a59]";
        const bodyColor =
          service.theme === "forest"
            ? "text-[#F5F1E6]/90"
            : "text-[#2F4A3B]";
        const [col1, col2] = splitBalancedColumns(service.photos);

        return (
          <div
            key={service.id}
            className={`w-full grid grid-cols-1 lg:grid-cols-12 ${themeClasses}`}
          >
            {/* Copy column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
              className={`lg:col-span-5 px-6 sm:px-12 lg:px-14 py-14 lg:py-20 flex flex-col justify-center ${
                isReversed ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <span
                className={`font-editorial text-5xl sm:text-6xl font-light opacity-35 mb-3 ${subtitleColor}`}
              >
                {service.number}
              </span>
              <p
                className={`text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold mb-2 ${subtitleColor}`}
              >
                {t(service.subtitle)}
              </p>
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight text-balance">
                {t(service.title)}
              </h3>
              <p
                className={`mt-5 text-base sm:text-lg leading-relaxed text-pretty ${bodyColor}`}
              >
                {t(service.description)}
              </p>
              <div className="mt-8">
                <a
                  href="#booking"
                  className={`inline-flex items-center px-6 py-3 rounded-full text-sm font-medium transition ${
                    service.theme === "forest"
                      ? "bg-[#789575] text-[#FFFDF6] hover:bg-[#5c7a59] btn-shimmer"
                      : "bg-[#1E352A] text-[#FFFDF6] hover:bg-[#2F4A3B] btn-shimmer"
                  }`}
                >
                  {t(SITE_COPY.nav.booking)}
                </a>
              </div>
            </motion.div>

            {/* Flush uncropped natural-aspect 2-column vertical flex stacks (zero clipping, zero frames) */}
            <div
              className={`lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-[2px] items-start ${
                service.theme === "forest" ? "bg-[#2F4A3B]" : "bg-[#EDE6D6]"
              } ${isReversed ? "lg:order-1" : "lg:order-2"}`}
            >
              {[col1, col2].map((colPhotos, colIdx) => (
                <div key={colIdx} className="flex flex-col gap-[2px]">
                  {colPhotos.map((photo, pIdx) => (
                    <motion.div
                      key={photo.src}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: (colIdx * 2 + pIdx) * 0.08 }}
                      className="relative w-full overflow-hidden"
                    >
                      <img
                        src={photo.src}
                        alt={t(photo.alt)}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        className="w-full h-auto block rounded-none border-0 transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
