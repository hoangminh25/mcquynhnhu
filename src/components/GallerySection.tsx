"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles, X, ZoomIn } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import {
  CURATED_ALBUMS,
  EDITORIAL_PORTRAITS,
  SITE_COPY,
} from "@/data/site-content";

interface GalleryItem {
  id: string;
  src: string;
  width: number;
  height: number;
  captionVi: string;
  captionEn: string;
  groupSlug: string;
}

export function GallerySection() {
  const { locale, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const allItems = useMemo<GalleryItem[]>(() => {
    const albumItems = CURATED_ALBUMS.flatMap((album) =>
      album.photos.map((photo, idx) => ({
        id: photo.id,
        src: photo.src,
        width: photo.width,
        height: photo.height,
        captionVi: `${album.title.vi} (${idx + 1})`,
        captionEn: `${album.title.en} (${idx + 1})`,
        groupSlug: album.slug,
      }))
    );
    const portraitItems = EDITORIAL_PORTRAITS.map((p, idx) => ({
      id: p.id,
      src: p.src,
      width: p.width,
      height: p.height,
      captionVi: `Chân dung MC Quỳnh Như (${idx + 1})`,
      captionEn: `Editorial Portrait Quynh Nhu (${idx + 1})`,
      groupSlug: "editorial",
    }));
    return [...albumItems, ...portraitItems];
  }, []);

  const visibleItems = useMemo(() => {
    if (activeFilter === "all") return allItems;
    return allItems.filter((item) => item.groupSlug === activeFilter);
  }, [activeFilter, allItems]);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prevPhoto = useCallback(() => {
    setLightboxIdx((idx) =>
      idx === null ? null : (idx - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);
  const nextPhoto = useCallback(() => {
    setLightboxIdx((idx) =>
      idx === null ? null : (idx + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevPhoto();
      if (e.key === "ArrowRight") nextPhoto();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, closeLightbox, prevPhoto, nextPhoto]);

  const filterTabs = [
    {
      slug: "all",
      labelVi: `${SITE_COPY.gallerySection.allTab.vi} (${allItems.length})`,
      labelEn: `${SITE_COPY.gallerySection.allTab.en} (${allItems.length})`,
    },
    ...CURATED_ALBUMS.map((a) => ({
      slug: a.slug,
      labelVi: `${a.title.vi} (${a.photos.length})`,
      labelEn: `${a.title.en} (${a.photos.length})`,
    })),
    {
      slug: "editorial",
      labelVi: `${SITE_COPY.gallerySection.editorialTab.vi} (${EDITORIAL_PORTRAITS.length})`,
      labelEn: `${SITE_COPY.gallerySection.editorialTab.en} (${EDITORIAL_PORTRAITS.length})`,
    },
  ];

  const currentItem =
    lightboxIdx !== null ? visibleItems[lightboxIdx] ?? null : null;

  return (
    <section id="gallery" className="w-full bg-[#F5F1E6] text-[#1E352A]">
      {/* Header & Album Filter Tabs */}
      <div className="w-full px-5 sm:px-10 lg:px-16 pt-16 pb-10 text-center">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#5c7a59] font-semibold mb-3">
            <Sparkles className="w-4 h-4" />
            <span>{t(SITE_COPY.gallerySection.eyebrow)}</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#1E352A] leading-tight text-balance">
            {t(SITE_COPY.gallerySection.heading)}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#2F4A3B] mx-auto lg:whitespace-nowrap">
            {t(SITE_COPY.gallerySection.subtitle)}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {filterTabs.map((tab) => {
            const active = activeFilter === tab.slug;
            return (
              <button
                key={tab.slug}
                type="button"
                onClick={() => {
                  setActiveFilter(tab.slug);
                  setLightboxIdx(null);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                  active
                    ? "bg-[#1E352A] text-[#FFFDF6] shadow-md"
                    : "bg-[#EDE6D6] text-[#2F4A3B] hover:bg-[#E5E8CE]"
                }`}
              >
                {locale === "vi" ? tab.labelVi : tab.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* 100vw Full-Bleed Edge-to-Edge Masonry Wall (Zero borders, Zero rounded frames) */}
      <div className="w-full columns-2 md:columns-3 lg:columns-4 gap-[2px] bg-[#E5E8CE]">
        {visibleItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="group relative block w-full mb-[2px] break-inside-avoid overflow-hidden rounded-none border-0 p-0 bg-[#1E352A] focus:outline-none cursor-zoom-in"
          >
            <img
              src={item.src}
              alt={locale === "vi" ? item.captionVi : item.captionEn}
              width={item.width}
              height={item.height}
              loading="lazy"
              className="w-full h-auto block rounded-none border-0 transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E352A]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 text-left pointer-events-none">
              <span className="text-xs sm:text-sm font-medium text-[#FFFDF6] text-pretty">
                {locale === "vi" ? item.captionVi : item.captionEn}
              </span>
              <ZoomIn className="w-4 h-4 text-[#E5E8CE] shrink-0 ml-2" />
            </div>
          </button>
        ))}
      </div>

      {/* Full-Screen Lightbox */}
      {currentItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
          className="fixed inset-0 z-[70] bg-[#1E352A]/95 backdrop-blur-md flex items-center justify-center"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close photo"
            className="absolute top-5 right-5 z-20 p-3 rounded-full bg-[#F5F1E6]/15 hover:bg-[#789575] text-[#FFFDF6] transition cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevPhoto();
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 z-20 p-3 rounded-full bg-[#F5F1E6]/15 hover:bg-[#789575] text-[#FFFDF6] transition cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-[96vw] max-h-[88vh] flex flex-col items-center"
          >
            <img
              src={currentItem.src}
              alt={locale === "vi" ? currentItem.captionVi : currentItem.captionEn}
              className="max-w-[94vw] max-h-[80vh] w-auto h-auto object-contain rounded-none border-0"
            />
            <div className="mt-4 px-4 text-center text-sm sm:text-base text-[#F5F1E6]">
              <span>
                {locale === "vi" ? currentItem.captionVi : currentItem.captionEn}
              </span>
              <span className="ml-3 text-[#E5E8CE]/75 text-xs">
                {(lightboxIdx ?? 0) + 1} / {visibleItems.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextPhoto();
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 z-20 p-3 rounded-full bg-[#F5F1E6]/15 hover:bg-[#789575] text-[#FFFDF6] transition cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
