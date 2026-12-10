"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { PARTNER_LOGOS, SITE_COPY } from "@/data/site-content";

export function BrandsSection() {
  const { t } = useLanguage();

  const row1 = PARTNER_LOGOS.slice(0, 10);
  const row2 = PARTNER_LOGOS.slice(10);

  const renderLogo = (partner: (typeof PARTNER_LOGOS)[number]) => (
    <div
      key={partner.id}
      className="flex items-center justify-center px-6 sm:px-9 py-3 shrink-0"
      title={partner.name}
    >
      <img
        src={partner.src}
        alt={partner.name}
        loading="lazy"
        className="h-10 sm:h-12 w-auto max-w-[150px] object-contain opacity-90 hover:opacity-100 transition-transform duration-300 hover:scale-105"
      />
    </div>
  );

  return (
    <section className="w-full bg-[#EDE6D6] text-[#1E352A] py-16 overflow-hidden">
      <div className="w-full px-5 sm:px-10 lg:px-16 text-center mb-10">
        <div className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#5c7a59] font-semibold mb-2">
          <Sparkles className="w-4 h-4" />
          <span>{t(SITE_COPY.brandsSection.eyebrow)}</span>
        </div>
        <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E352A] text-balance">
          {t(SITE_COPY.brandsSection.heading)}
        </h2>
      </div>

      <div className="space-y-6">
        <div className="w-full overflow-hidden">
          <div className="flex w-max animate-marquee-left items-center">
            {row1.map(renderLogo)}
            {row1.map((p) => renderLogo({ ...p, id: `${p.id}-dup1` }))}
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <div className="flex w-max animate-marquee-right items-center">
            {row2.map(renderLogo)}
            {row2.map((p) => renderLogo({ ...p, id: `${p.id}-dup2` }))}
          </div>
        </div>
      </div>
    </section>
  );
}
