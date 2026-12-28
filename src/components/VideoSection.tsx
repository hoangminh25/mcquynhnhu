"use client";

import React, { useMemo, useState } from "react";
import { ExternalLink, Play, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import {
  ALL_VIDEOS,
  type CuratedVideo,
  NEW_VIDEO_IDS,
  SITE_COPY,
} from "@/data/site-content";

function InlineReelCard({
  vid,
  isPlaying,
  onPlay,
  onEnded,
  locale,
  title,
}: {
  vid: CuratedVideo;
  isPlaying: boolean;
  onPlay: () => void;
  onEnded: () => void;
  locale: "vi" | "en";
  title: string;
}) {
  const isPortrait = vid.height >= vid.width;

  return (
    <div className="flex flex-col items-center">
      <div className="relative aspect-[9/16] w-full max-w-[270px] sm:max-w-[290px] md:max-w-[300px] mx-auto rounded-[20px] md:rounded-[28px] overflow-hidden bg-[#14251D] border border-[#789575]/40 shadow-2xl hover:border-[#E5E8CE]/65 transition-all duration-500 group flex flex-col justify-center">
        {isPlaying ? (
          <video
            key={vid.videoSrc}
            poster={vid.src}
            controls
            autoPlay
            playsInline
            preload="auto"
            disablePictureInPicture
            controlsList="nodownload noplaybackrate"
            onEnded={onEnded}
            className={`w-full h-full relative z-10 outline-none ${
              isPortrait ? "object-cover" : "object-contain bg-[#0F1C16]"
            }`}
          >
            <source src={vid.videoSrc} type="video/mp4" />
          </video>
        ) : (
          <div className="absolute inset-0 z-0">
            <img
              src={vid.src}
              alt={title}
              width={vid.width}
              height={vid.height}
              loading="lazy"
              className="w-full h-full object-cover object-[center_18%] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14251D]/85 via-transparent to-black/35" />

            <button
              type="button"
              onClick={onPlay}
              aria-label={title}
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 cursor-pointer"
            >
              <span className="w-16 h-16 rounded-full bg-[#1E352A]/85 border-2 border-[#E5E8CE] flex items-center justify-center shadow-2xl group-hover:bg-[#789575] group-hover:border-[#FFFDF6] group-hover:scale-105 transition-all duration-300">
                <Play className="w-7 h-7 text-[#E5E8CE] group-hover:text-[#FFFDF6] fill-current ml-0.5 transition-colors" />
              </span>
              <span className="text-xs uppercase tracking-[0.16em] text-[#FFFDF6] font-medium bg-[#14251D]/85 px-3.5 py-1.5 rounded-full border border-[#789575]/45 backdrop-blur-sm group-hover:border-[#E5E8CE]/60 transition-colors">
                {locale === "vi" ? "Nhấn để xem clip" : "Tap to play clip"}
              </span>
            </button>
          </div>
        )}

        {vid.tiktokUrl && (
          <a
            href={vid.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={locale === "vi" ? "Mở video trên TikTok" : "Watch on TikTok"}
            className="absolute top-3 right-3 z-30 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#14251D]/85 border border-[#789575]/45 text-[#E5E8CE] hover:text-[#FFFDF6] hover:border-[#E5E8CE] transition-all duration-300 text-[11px] font-medium shadow-md backdrop-blur-sm"
          >
            <span>TikTok</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>

      <div className="text-center mt-4 px-2 max-w-[300px]">
        <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#FFFDF6] leading-snug text-balance">
          {title}
        </h3>
      </div>
    </div>
  );
}

export function VideoSection() {
  const { locale, t } = useLanguage();
  const [category, setCategory] = useState<string>(
    SITE_COPY.videoSection.tabs[0].id
  );
  const [playingId, setPlayingId] = useState<string | null>(null);

  const filteredVideos = useMemo(() => {
    const newOrder = new Map(NEW_VIDEO_IDS.map((id, idx) => [id, idx]));
    return ALL_VIDEOS.filter((v) => v.category === category).sort((a, b) => {
      const aNew = newOrder.get(a.id);
      const bNew = newOrder.get(b.id);
      if (aNew !== undefined && bNew !== undefined) return aNew - bNew;
      if (aNew !== undefined) return -1;
      if (bNew !== undefined) return 1;
      return Number(Boolean(b.tiktokUrl)) - Number(Boolean(a.tiktokUrl));
    });
  }, [category]);

  return (
    <section id="videos" className="w-full bg-[#1E352A] text-[#F5F1E6]">
      <div className="w-full px-5 sm:px-10 lg:px-16 pt-16 pb-12">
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
                onClick={() => {
                  setCategory(tab.id);
                  setPlayingId(null);
                }}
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

      {/* Centered 9:16 inline reel grid inspired by mcminhkhoa.site */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filteredVideos.map((vid) => (
            <InlineReelCard
              key={vid.id}
              vid={vid}
              isPlaying={playingId === vid.id}
              onPlay={() => setPlayingId(vid.id)}
              onEnded={() => setPlayingId(null)}
              locale={locale}
              title={t(vid.localizedTitle)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
