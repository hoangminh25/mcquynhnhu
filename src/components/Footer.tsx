"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import { SocialLinks } from "./SocialLinks";
import { BRAND_ASSETS, SITE_COPY } from "@/data/site-content";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="w-full bg-[#162920] text-[#E5E8CE] border-t border-[#789575]/25 px-6 sm:px-12 lg:px-16 py-12">
      <div className="w-full flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="flex items-center gap-5">
          <img
            src={BRAND_ASSETS.logoWhite}
            alt="MC Quynh Nhu White Logo"
            className="h-16 w-auto object-contain shrink-0"
          />
          <div>
            <p className="font-editorial text-xl sm:text-2xl italic text-[#FFFDF6]">
              {t(SITE_COPY.footer.tagline)}
            </p>
            <p className="text-xs sm:text-sm text-[#E5E8CE]/75 mt-1">
              {t(SITE_COPY.footer.credit)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm">
          <Link
            href="/policy"
            className="hover:text-[#FFFDF6] underline underline-offset-4 transition"
          >
            {t(SITE_COPY.footer.policyLink)}
          </Link>

          <SocialLinks
            className="gap-5"
            linkClassName="hover:text-[#FFFDF6] transition"
            iconClassName="w-5 h-5"
            exclude={["tiktok"]}
          />
        </div>
      </div>
    </footer>
  );
}
