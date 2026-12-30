"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { BRAND_ASSETS, SITE_COPY } from "@/data/site-content";

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: "#about", label: SITE_COPY.nav.about },
    { href: "#services", label: SITE_COPY.nav.services },
    { href: "#videos", label: SITE_COPY.nav.videos },
    { href: "#gallery", label: SITE_COPY.nav.gallery },
    { href: "#feedback", label: SITE_COPY.nav.feedback },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#F5F1E6]/92 backdrop-blur-md border-b border-[#789575]/20 shadow-sm"
          : "bg-[#1E352A]/90 md:bg-transparent md:bg-gradient-to-b md:from-[#1E352A]/70 md:via-[#1E352A]/35 md:to-transparent"
      }`}
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="relative flex items-center gap-3 shrink-0 group focus:outline-none h-12 sm:h-14"
          aria-label="MC Quynh Nhu Home"
        >
          <img
            src={BRAND_ASSETS.logoWhite}
            alt="Quynh Nhu Bilingual Wedding Host Logo"
            className={`h-12 sm:h-14 w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
              scrolled ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          />
          <img
            src={BRAND_ASSETS.logoDark}
            alt="Quynh Nhu Bilingual Wedding Host Logo"
            aria-hidden={!scrolled}
            className={`absolute left-0 top-0 h-12 sm:h-14 w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
              scrolled ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium tracking-wide whitespace-nowrap transition-colors ${
                scrolled
                  ? "text-[#1E352A] hover:text-[#789575]"
                  : "text-[#FFFDF6]/95 hover:text-[#E5E8CE]"
              }`}
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label="Language switcher"
            className={`flex items-center rounded-full p-0.5 text-xs font-medium border transition-colors ${
              scrolled
                ? "bg-[#EDE6D6] border-[#789575]/35 text-[#1E352A]"
                : "bg-[#1E352A]/55 border-[#FFFDF6]/30 text-[#FFFDF6] backdrop-blur-sm"
            }`}
          >
            <button
              type="button"
              onClick={() => setLocale("vi")}
              className={`px-2.5 py-1 rounded-full transition cursor-pointer whitespace-nowrap ${
                locale === "vi"
                  ? "bg-[#789575] text-[#FFFDF6] shadow-sm"
                  : "hover:opacity-80"
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`px-2.5 py-1 rounded-full transition cursor-pointer whitespace-nowrap ${
                locale === "en"
                  ? "bg-[#789575] text-[#FFFDF6] shadow-sm"
                  : "hover:opacity-80"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#booking"
            className="btn-shimmer hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide bg-[#789575] text-[#FFFDF6] hover:bg-[#5c7a59] transition shadow-md whitespace-nowrap"
          >
            {t(SITE_COPY.nav.booking)}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className={`lg:hidden p-2 rounded-full transition cursor-pointer ${
              scrolled
                ? "text-[#1E352A] hover:bg-[#EDE6D6]"
                : "text-[#FFFDF6] hover:bg-[#1E352A]/50"
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#F5F1E6]/98 backdrop-blur-md border-b border-[#789575]/25 px-6 py-5 flex flex-col gap-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium text-[#1E352A] hover:text-[#789575] py-1.5 border-b border-[#789575]/15"
            >
              {t(item.label)}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setMobileOpen(false)}
            className="btn-shimmer mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full text-sm font-medium bg-[#789575] text-[#FFFDF6]"
          >
            {t(SITE_COPY.nav.booking)}
          </a>
        </div>
      )}
    </header>
  );
}
