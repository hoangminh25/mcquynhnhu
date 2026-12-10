"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Play, Sparkles, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import {
  ALL_VIDEOS,
  type CuratedVideo,
  SITE_COPY,
} from "@/data/site-content";

export function VideoSection() {
  const { locale, t } = useLanguage();
  const [category, setCategory] = useState<string>("all");
  const [activeVideo, setActiveVideo] = useState<CuratedVideo | null>(null);

  const filteredVideos = useMemo(() => {
    if (category === "all") return ALL_VIDEOS;
    return ALL_VIDEOS.filter((v) => v.category === category);
  }, [category]);

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo]);

  return (
    <section id="videos" className="w-full bg-[#1E352A] text-[#F5F1E6]">
      <div className="w-full px-5 sm:px-10 lg:px-16 pt-16 pb-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#E5E8CE] font-semibold mb-3">
            <Sparkles className="w-4 h-4 text-[#A7BF9E]" />
            <span>{t(SITE_COPY.videoSection.eyebrow)}</span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#FFFDF6] leading-tight text-balance">
            {t(SITE_COPY.videoSection.heading)}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#E5E8CE]/85 max-w-2xl mx-auto text-pretty">
            {t(SITE_COPY.videoSection.subtitle)}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {SITE_COPY.videoSection.tabs.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                  active
                    ? "bg-[#E5E8CE] text-[#1E352A] shadow-md"
                    : "bg-[#2F4A3B]/80 text-[#F5F1E6] hover:bg-[#789575]"
                }`}
              >
                {t(tab.label)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Bleed Edge-to-Edge Video Posters Grid (Zero card frames, Zero rounded borders) */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-[2px] bg-[#2F4A3B]">
        {filteredVideos.map((vid) => (
          <button
            key={vid.id}
            type="button"
            onClick={() => setActiveVideo(vid)}
            className="group relative w-full aspect-[9/14] overflow-hidden rounded-none border-0 p-0 bg-[#14251D] text-left cursor-pointer focus:outline-none"
          >
            <img
              src={vid.src}
              alt={t(vid.localizedTitle)}
              width={vid.width}
              height={vid.height}
              loading="lazy"
              className="w-full h-full object-cover object-[center_18%] rounded-none border-0 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E352A]/90 via-[#1E352A]/20 to-transparent transition-opacity" />

            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex items-center justify-center w-14 h-14 rounded-full bg-[#F5F1E6]/25 group-hover:bg-[#789575] text-[#FFFDF6] backdrop-blur-md border border-[#FFFDF6]/45 transition-all duration-300 group-hover:scale-110 shadow-xl">
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </span>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4">
              <span className="inline-block text-[10px] uppercase tracking-[0.18em] text-[#E5E8CE]/85 mb-1">
                {locale === "vi" ? "Video dẫn thực tế" : "Live Wedding Clip"}
              </span>
              <h3 className="font-editorial text-lg sm:text-xl font-semibold text-[#FFFDF6] leading-snug text-balance">
                {t(vid.localizedTitle)}
              </h3>
            </div>
          </button>
        ))}
      </div>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-[70] bg-[#1E352A]/95 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            aria-label="Close video player"
            className="absolute top-5 right-5 z-20 p-3 rounded-full bg-[#F5F1E6]/15 hover:bg-[#789575] text-[#FFFDF6] transition cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl flex flex-col items-center"
          >
            <video
              key={activeVideo.videoSrc}
              src={activeVideo.videoSrc}
              poster={activeVideo.src}
              controls
              autoPlay
              playsInline
              preload="auto"
              disablePictureInPicture
              controlsList="nodownload noplaybackrate"
              className="max-h-[82vh] max-w-[92vw] w-auto h-auto bg-[#0F1C16] shadow-2xl outline-none"
            />
            <div className="mt-4 w-full text-[#F5F1E6] text-center">
              <h3 className="font-editorial text-2xl font-semibold">
                {t(activeVideo.localizedTitle)}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
