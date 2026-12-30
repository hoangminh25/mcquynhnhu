"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { PhotoMarquee } from "./PhotoMarquee";
import {
  CURATED_ALBUMS,
  EDITORIAL_PORTRAITS,
  NEW_GALLERY_PHOTO_IDS,
  SITE_COPY,
  getPhotoObjectPosition,
  toMarqueeThumbSrc,
} from "@/data/site-content";

interface GalleryItem {
  id: string;
  src: string;
  width: number;
  height: number;
  captionVi: string;
  captionEn: string;
}

export function GallerySection() {
  const { locale, t } = useLanguage();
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
      }))
    );
    const portraitItems = EDITORIAL_PORTRAITS.map((p, idx) => ({
      id: p.id,
      src: p.src,
      width: p.width,
      height: p.height,
      captionVi: `Chân dung MC Quỳnh Như (${idx + 1})`,
      captionEn: `Editorial Portrait Quynh Nhu (${idx + 1})`,
    }));
    const itemById = new Map<string, GalleryItem>();
    for (const item of [...albumItems, ...portraitItems]) {
      itemById.set(item.id, item);
    }

    const priorityItems = NEW_GALLERY_PHOTO_IDS.map((id) => itemById.get(id)).filter(
      (item): item is GalleryItem => Boolean(item)
    );
    const priorityIds = new Set(priorityItems.map((item) => item.id));

    const remainingAlbums = albumItems.filter((item) => !priorityIds.has(item.id));
    const remainingPortraits = portraitItems.filter((item) => !priorityIds.has(item.id));

    // Interleave remaining albums so neighbouring cards come from different weddings
    const mixedRemaining: GalleryItem[] = [];
    const step = Math.max(
      1,
      Math.round(remainingAlbums.length / Math.max(1, remainingPortraits.length))
    );
    let a = 0;
    let p = 0;
    while (a < remainingAlbums.length || p < remainingPortraits.length) {
      for (let k = 0; k < step && a < remainingAlbums.length; k++) {
        mixedRemaining.push(remainingAlbums[a++]);
      }
      if (p < remainingPortraits.length) {
        mixedRemaining.push(remainingPortraits[p++]);
      }
    }
    return [...priorityItems, ...mixedRemaining];
  }, []);

  // Two rows running in opposite directions
  const rows = useMemo(() => {
    const top: { item: GalleryItem; idx: number }[] = [];
    const bottom: { item: GalleryItem; idx: number }[] = [];
    allItems.forEach((item, idx) => (idx % 2 === 0 ? top : bottom).push({ item, idx }));
    return [top, bottom];
  }, [allItems]);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prevPhoto = useCallback(() => {
    setLightboxIdx((idx) =>
      idx === null ? null : (idx - 1 + allItems.length) % allItems.length
    );
  }, [allItems.length]);
  const nextPhoto = useCallback(() => {
    setLightboxIdx((idx) => (idx === null ? null : (idx + 1) % allItems.length));
  }, [allItems.length]);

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

  const currentItem = lightboxIdx !== null ? allItems[lightboxIdx] ?? null : null;

  return (
    <section id="gallery" className="w-full bg-[#F5F1E6] text-[#1E352A] pb-20">
      <div className="w-full px-5 sm:px-10 lg:px-16 pt-16 pb-6 text-center">
        <div className="max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#5c7a59] font-semibold mb-3">
            <Sparkles className="w-4 h-4" />
            <span>{t(SITE_COPY.gallerySection.eyebrow)}</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#1E352A] leading-tight text-balance">
            {t(SITE_COPY.gallerySection.heading)}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#2F4A3B] mx-auto max-w-2xl text-pretty">
            {t(SITE_COPY.gallerySection.subtitle)}
          </p>
        </div>
      </div>

      {/* Running photo strips with faded edges */}
      {rows.map((row, rowIdx) => (
        <PhotoMarquee
          key={rowIdx}
          direction={rowIdx === 0 ? "left" : "right"}
          tiltOffset={rowIdx}
          photos={row.map(({ item }) => ({
            key: item.id,
            src: toMarqueeThumbSrc(item.src),
            alt: locale === "vi" ? item.captionVi : item.captionEn,
            objectPosition: getPhotoObjectPosition(item.id),
          }))}
          onPhotoClick={(i) => setLightboxIdx(row[i].idx)}
        />
      ))}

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
                {(lightboxIdx ?? 0) + 1} / {allItems.length}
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
