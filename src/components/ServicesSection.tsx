"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { PhotoMarquee } from "./PhotoMarquee";
import {
  SITE_COPY,
  WEDDING_SERVICES,
  getPhotoObjectPosition,
  toMarqueeThumbSrc,
} from "@/data/site-content";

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

      {/* Alternating service bands */}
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

            {/* Running polaroid strip of this service's photos */}
            <div
              className={`lg:col-span-7 min-w-0 flex items-center pb-8 lg:py-10 ${
                isReversed ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <PhotoMarquee
                direction={isReversed ? "right" : "left"}
                tiltOffset={idx}
                photos={service.photos.map((photo) => ({
                  key: photo.src,
                  src: toMarqueeThumbSrc(photo.src),
                  alt: t(photo.alt),
                  objectPosition: getPhotoObjectPosition(photo.src),
                }))}
                cardClassName="w-48 sm:w-60 lg:w-64"
              />
            </div>
          </div>
        );
      })}
    </section>
  );
}
