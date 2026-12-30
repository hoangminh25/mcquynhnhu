"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";
import {
  ALL_FEEDBACKS,
  type CuratedFeedback,
  SITE_COPY,
} from "@/data/site-content";

const photoFeedbacks = ALL_FEEDBACKS.filter((f) => !f.isVideo);
const videoFeedbacks = ALL_FEEDBACKS.filter((f) => f.isVideo);

function formatDuration(seconds?: number | null) {
  if (!seconds || !Number.isFinite(seconds)) return null;
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function FeedbackSection() {
  const { locale, t } = useLanguage();
  const copy = SITE_COPY.feedbackSection;
  const [slideIdx, setSlideIdx] = useState(0);
  const [modalItem, setModalItem] = useState<CuratedFeedback | null>(null);
  const touchStartX = useRef<number | null>(null);

  const total = photoFeedbacks.length;
  const current = photoFeedbacks[slideIdx];

  const prev = useCallback(
    () => setSlideIdx((i) => (i - 1 + total) % total),
    [total]
  );
  const next = useCallback(() => setSlideIdx((i) => (i + 1) % total), [total]);

  useEffect(() => {
    if (!modalItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalItem]);

  if (!current) return null;

  return (
    <section
      id="feedback"
      className="w-full bg-[#F5F1E6] text-[#1E352A] py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#789575]" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#5c7a59] font-semibold">
              {t(copy.eyebrow)}
            </span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl lg:text-[3.6rem] font-normal text-[#1E352A] leading-[1.18]">
            {t(copy.heading)} <br className="hidden sm:inline" />
            <span className="italic text-[#789575]">{t(copy.headingAccent)}</span>
          </h2>
          <div className="flex items-center justify-center gap-3 pt-1" aria-hidden="true">
            <span className="w-8 h-px bg-[#789575]/40" />
            <span className="text-[#789575] text-xs">✦</span>
            <span className="w-8 h-px bg-[#789575]/40" />
          </div>
        </div>

        {/* Main slider + thumbnails */}
        <div className="space-y-4 sm:space-y-6">
          <div
            className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/9] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-[#EDE6D6] border border-[#DED7CA] group"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(dx) > 40) (dx > 0 ? prev : next)();
              touchStartX.current = null;
            }}
          >
            <AnimatePresence mode="wait">
              <motion.button
                key={current.id}
                type="button"
                onClick={() => setModalItem(current)}
                aria-label={t(copy.zoomCard)}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 w-full h-full cursor-zoom-in"
              >
                {/* Soft blurred fill behind the portrait-shaped card */}
                <img
                  src={current.src}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-40"
                />
                <img
                  src={current.src}
                  alt={t(current.coupleName)}
                  loading="lazy"
                  decoding="async"
                  className="relative w-full h-full object-contain p-2 sm:p-4"
                />
              </motion.button>
            </AnimatePresence>

            <span className="absolute top-4 right-4 bg-black/60 text-white p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm shadow-md pointer-events-none">
              <Maximize2 className="w-4 h-4" />
            </span>

            <button
              type="button"
              onClick={prev}
              aria-label={t(copy.prevSlide)}
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-white text-[#1E352A] hover:text-[#789575] flex items-center justify-center shadow-xl transition-colors border border-[#DED7CA] cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={t(copy.nextSlide)}
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-white text-[#1E352A] hover:text-[#789575] flex items-center justify-center shadow-xl transition-colors border border-[#DED7CA] cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full pointer-events-none text-white text-[11px] tabular-nums shadow-lg">
              <span>
                {slideIdx + 1} / {total}
              </span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <div className="flex items-center gap-1.5">
                {photoFeedbacks.map((fb, i) => (
                  <span
                    key={fb.id}
                    className={`h-1.5 rounded-full transition-all ${
                      i === slideIdx ? "w-5 bg-[#E5E8CE]" : "w-1.5 bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div
            className="grid gap-2 sm:gap-4"
            style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
          >
            {photoFeedbacks.map((fb, i) => (
              <button
                key={fb.id}
                type="button"
                onClick={() => setSlideIdx(i)}
                aria-label={t(fb.coupleName)}
                aria-current={i === slideIdx}
                className={`relative aspect-[16/9] w-full rounded-lg sm:rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-[#EDE6D6] ${
                  i === slideIdx
                    ? "border-[#789575] shadow-lg opacity-100"
                    : "border-[#DED7CA] opacity-65 hover:opacity-100 hover:border-[#1E352A]"
                }`}
              >
                <img
                  src={fb.src}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Video feedback cards */}
        {videoFeedbacks.length > 0 && (
          <div className="pt-6 flex flex-wrap justify-center gap-3.5 sm:gap-6">
            {videoFeedbacks.map((vfb) => {
              const duration = formatDuration(vfb.duration);
              return (
                <div
                  key={vfb.id}
                  className="group relative w-[calc(50%-0.45rem)] sm:w-64 lg:w-[268px] aspect-[9/15] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#14251D] border border-[#DED7CA] hover:border-[#789575] shadow-md hover:shadow-2xl transition-colors duration-300"
                >
                  <button
                    type="button"
                    onClick={() => setModalItem(vfb)}
                    aria-label={`${t(copy.watchVideo)}: ${t(vfb.coupleName)}`}
                    className="absolute inset-0 w-full h-full cursor-pointer flex flex-col justify-between text-left"
                  >
                    <img
                      src={vfb.src}
                      alt={t(vfb.coupleName)}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/25 pointer-events-none" />

                    <div className="relative z-10 p-3 sm:p-3.5 flex justify-end">
                      {duration && (
                        <span className="text-[9px] sm:text-[10px] tabular-nums bg-black/65 backdrop-blur-md border border-white/20 px-2 py-0.5 rounded-full text-white/90">
                          {duration}
                        </span>
                      )}
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                      <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#1E352A] via-[#5c7a59] to-[#A7BF9E] text-white flex items-center justify-center shadow-[0_0_25px_rgba(120,149,117,0.7)] border border-white/30 transition-transform duration-300 group-hover:scale-110">
                        <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
                      </span>
                    </div>

                    <div className="relative z-10 p-3 sm:p-3.5 space-y-2">
                      <p className="font-editorial text-base sm:text-lg text-white leading-snug text-balance">
                        {t(vfb.coupleName)}
                      </p>
                      <div className="flex items-center justify-between text-[9px] sm:text-[10px]">
                        <span className="text-[#E5E8CE] group-hover:text-white flex items-center gap-1.5 transition-colors font-medium">
                          <span>{t(copy.watchVideo)}</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                        <span className="text-white/80 flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10">
                          <Film className="w-3 h-3 text-[#E5E8CE]" />
                          <span>Video</span>
                        </span>
                      </div>
                    </div>
                  </button>

                  {vfb.tiktokUrl && (
                    <a
                      href={vfb.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={
                        locale === "vi"
                          ? "Mở video trên TikTok"
                          : "Watch on TikTok"
                      }
                      className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#14251D]/85 border border-[#789575]/45 text-[#E5E8CE] hover:text-[#FFFDF6] hover:border-[#E5E8CE] transition-all duration-300 text-[10px] font-medium shadow-md backdrop-blur-sm"
                    >
                      <span>TikTok</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Full-size message or video */}
      {modalItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setModalItem(null)}
          className="fixed inset-0 z-[70] bg-[#1E352A]/95 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setModalItem(null)}
            aria-label="Close"
            className="absolute top-5 right-5 z-20 p-3 rounded-full bg-[#F5F1E6]/15 hover:bg-[#789575] text-[#FFFDF6] transition cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center"
          >
            {modalItem.isVideo && modalItem.videoSrc ? (
              <video
                key={modalItem.videoSrc}
                poster={modalItem.src}
                controls
                autoPlay
                playsInline
                preload="auto"
                disablePictureInPicture
                controlsList="nodownload noplaybackrate"
                className="max-h-[82vh] max-w-[92vw] w-auto h-auto bg-[#0F1C16] shadow-2xl outline-none"
              >
                <source src={modalItem.videoSrc} type="video/mp4" />
              </video>
            ) : (
              <img
                src={modalItem.src}
                alt={t(modalItem.coupleName)}
                className="max-h-[82vh] w-auto object-contain"
              />
            )}
            <p className="mt-4 text-sm sm:text-base text-[#F5F1E6] text-center">
              {locale === "vi" ? modalItem.coupleName.vi : modalItem.coupleName.en}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
