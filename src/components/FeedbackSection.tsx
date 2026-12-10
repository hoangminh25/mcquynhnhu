"use client";

import React, { useEffect, useState } from "react";
import { Play, Quote, Sparkles, X, ZoomIn } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import {
  ALL_FEEDBACKS,
  type CuratedFeedback,
  SITE_COPY,
} from "@/data/site-content";

export function FeedbackSection() {
  const { locale, t } = useLanguage();
  const [modalItem, setModalItem] = useState<CuratedFeedback | null>(null);

  useEffect(() => {
    if (!modalItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalItem]);

  const photoFeedbacks = ALL_FEEDBACKS.filter((f) => !f.isVideo);
  const videoFeedbacks = ALL_FEEDBACKS.filter((f) => f.isVideo);

  return (
    <section id="feedback" className="w-full bg-[#E5E8CE] text-[#1E352A]">
      <div className="w-full px-5 sm:px-10 lg:px-16 pt-16 pb-12 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#5c7a59] font-semibold mb-3">
            <Sparkles className="w-4 h-4" />
            <span>{t(SITE_COPY.feedbackSection.eyebrow)}</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#1E352A] leading-tight text-balance">
            {t(SITE_COPY.feedbackSection.heading)}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#2F4A3B] max-w-2xl mx-auto text-pretty">
            {t(SITE_COPY.feedbackSection.subtitle)}
          </p>
        </div>
      </div>

      {/* 5 Real Screenshot Feedback Cards + Full-Bleed Edge-to-Edge Photos */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-[2px] bg-[#789575]/30">
        {photoFeedbacks.map((fb) => (
          <div
            key={fb.id}
            className="flex flex-col bg-[#F5F1E6] justify-between"
          >
            <button
              type="button"
              onClick={() => setModalItem(fb)}
              className="group relative w-full overflow-hidden rounded-none border-0 p-0 cursor-zoom-in focus:outline-none"
            >
              <img
                src={fb.src}
                alt={t(fb.coupleName)}
                loading="lazy"
                className="w-full h-auto block rounded-none border-0 transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-[#1E352A]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F5F1E6]/95 text-[#1E352A] text-xs font-medium shadow">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>{t(SITE_COPY.feedbackSection.zoomCard)}</span>
                </span>
              </div>
            </button>

            <div className="p-5 flex-1 flex flex-col justify-between bg-[#F5F1E6]">
              <div>
                <Quote className="w-5 h-5 text-[#789575] mb-2" />
                <p className="text-xs sm:text-sm text-[#2F4A3B] leading-relaxed text-pretty">
                  &ldquo;{t(fb.quote)}&rdquo;
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#789575]/20">
                <div className="font-editorial text-lg font-semibold text-[#1E352A]">
                  {t(fb.coupleName)}
                </div>
                <div className="text-[11px] uppercase tracking-[0.14em] text-[#5c7a59]">
                  {t(fb.ceremonyContext)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 2 Video Reflections (Chú rể Ozzy + Feedback CD.mov) */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-[2px] bg-[#789575]/30 mt-[2px]">
        {videoFeedbacks.map((vfb) => (
          <div
            key={vfb.id}
            className="grid grid-cols-1 sm:grid-cols-12 bg-[#1E352A] text-[#F5F1E6]"
          >
            <button
              type="button"
              onClick={() => setModalItem(vfb)}
              className="group relative sm:col-span-6 aspect-[4/5] sm:aspect-auto sm:min-h-[380px] overflow-hidden rounded-none border-0 p-0 cursor-pointer focus:outline-none"
            >
              <img
                src={vfb.src}
                alt={t(vfb.coupleName)}
                loading="lazy"
                className="w-full h-full object-cover object-[center_20%] rounded-none border-0 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#1E352A]/35 group-hover:bg-[#1E352A]/20 transition-colors flex items-center justify-center">
                <span className="flex items-center justify-center w-16 h-16 rounded-full bg-[#789575]/95 text-[#FFFDF6] shadow-xl transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </span>
              </div>
            </button>

            <div className="sm:col-span-6 p-7 sm:p-9 flex flex-col justify-center">
              <span className="text-xs uppercase tracking-[0.2em] text-[#A7BF9E] font-medium mb-2">
                {t(vfb.ceremonyContext)}
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FFFDF6] leading-snug text-balance">
                {t(vfb.coupleName)}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#E5E8CE]/90 leading-relaxed text-pretty">
                &ldquo;{t(vfb.quote)}&rdquo;
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setModalItem(vfb)}
                  className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#789575] hover:bg-[#5c7a59] text-[#FFFDF6] text-xs sm:text-sm font-medium transition cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{t(SITE_COPY.feedbackSection.watchVideo)}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for either Full-Res Image or Drive Video Feedback */}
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
            aria-label="Close modal"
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
                src={modalItem.videoSrc}
                poster={modalItem.src}
                controls
                autoPlay
                playsInline
                preload="auto"
                disablePictureInPicture
                controlsList="nodownload noplaybackrate"
                className="max-h-[82vh] max-w-[92vw] w-auto h-auto bg-[#0F1C16] shadow-2xl outline-none"
              />
            ) : (
              <img
                src={modalItem.src}
                alt={t(modalItem.coupleName)}
                className="max-h-[82vh] w-auto object-contain rounded-none border-0"
              />
            )}
            <p className="mt-4 text-sm sm:text-base text-[#F5F1E6] text-center">
              {locale === "vi"
                ? modalItem.coupleName.vi
                : modalItem.coupleName.en}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
