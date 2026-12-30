"use client";

import React, { useEffect, useRef, useState } from "react";
import { Music2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { MUSIC_PLAYLIST } from "@/data/site-content";

function formatClock(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function MusicPlayer() {
  const { locale } = useLanguage();
  const playerRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);
  const autoAdvanceRef = useRef(false);
  const isMutedRef = useRef(false);
  const didMountRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [trackIdx, setTrackIdx] = useState(0);
  const track = MUSIC_PLAYLIST[trackIdx];

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const fadeToVolume = (targetVol: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
    const start = audio.volume;
    const steps = 16;
    let step = 0;
    fadeTimerRef.current = window.setInterval(() => {
      step += 1;
      const ratio = step / steps;
      audio.volume = Math.max(
        0,
        Math.min(1, start + (targetVol - start) * ratio)
      );
      if (step >= steps && fadeTimerRef.current) {
        window.clearInterval(fadeTimerRef.current);
      }
    }, 55);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0;

    const gestureEvents: (keyof WindowEventMap)[] = [
      "pointerdown",
      "touchstart",
      "click",
      "keydown",
    ];

    const removeGestureListeners = () => {
      for (const evt of gestureEvents) {
        window.removeEventListener(evt, tryAutoStart, { capture: true });
      }
    };

    const tryAutoStart = (event: Event) => {
      if (
        event.target instanceof Node &&
        playerRef.current?.contains(event.target)
      ) {
        return;
      }
      if (userPausedRef.current || !audioRef.current) {
        removeGestureListeners();
        return;
      }
      if (!audioRef.current.paused) {
        removeGestureListeners();
        return;
      }
      audioRef.current
        .play()
        .then(() => {
          fadeToVolume(isMutedRef.current ? 0 : 0.45);
          removeGestureListeners();
        })
        .catch(() => {
          // Wait for next user gesture
        });
    };

    audio
      .play()
      .then(() => {
        fadeToVolume(isMutedRef.current ? 0 : 0.45);
      })
      .catch(() => {
        for (const evt of gestureEvents) {
          window.addEventListener(evt, tryAutoStart, {
            capture: true,
            passive: true,
          });
        }
      });

    return () => {
      removeGestureListeners();
      if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const audio = audioRef.current;
    if (!audio || !autoAdvanceRef.current || userPausedRef.current) return;
    audio.load();
    audio
      .play()
      .then(() => {
        autoAdvanceRef.current = false;
        if (!isMutedRef.current && audio.volume === 0) {
          fadeToVolume(0.45);
        }
      })
      .catch(() => {
        // Retry on canPlay event
      });
  }, [trackIdx]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      userPausedRef.current = false;
      audio.volume = isMuted ? 0 : 0.05;
      audio
        .play()
        .then(() => {
          fadeToVolume(isMuted ? 0 : 0.45);
        })
        .catch(() => {});
    } else {
      userPausedRef.current = true;
      audio.pause();
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audio.muted = nextMuted;
    if (!nextMuted && audio.volume === 0) {
      audio.volume = 0.45;
    }
  };

  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <div
      ref={playerRef}
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2.5 bg-[#1E352A]/92 text-[#F5F1E6] backdrop-blur-md px-3.5 py-2.5 rounded-full border border-[#E5E8CE]/25 shadow-xl"
    >
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setDuration(d);
        }}
        onTimeUpdate={(e) => {
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onCanPlay={(e) => {
          // Continue the playlist after a track change
          if (autoAdvanceRef.current && !userPausedRef.current) {
            autoAdvanceRef.current = false;
            e.currentTarget.play().catch(() => {});
          }
        }}
        onEnded={() => {
          if (userPausedRef.current) {
            setIsPlaying(false);
            return;
          }
          autoAdvanceRef.current = true;
          setCurrentTime(0);
          setTrackIdx((prev) => (prev + 1) % MUSIC_PLAYLIST.length);
        }}
      />

      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className={`relative flex items-center justify-center w-9 h-9 rounded-full bg-[#789575] text-[#FFFDF6] hover:bg-[#5c7a59] transition cursor-pointer shrink-0 ${
          !isPlaying ? "btn-shimmer" : ""
        }`}
      >
        {isPlaying ? (
          <Pause className="w-4 h-4" />
        ) : (
          <Play className="w-4 h-4 ml-0.5" />
        )}
      </button>

      <div className="flex flex-col pr-1 min-w-[144px]">
        <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-[#E5E8CE]/80">
          <span className="inline-flex items-center gap-1">
            <Music2 className="w-3 h-3 text-[#E5E8CE]" />
            <span>{locale === "vi" ? "Nhạc nền" : "Soundtrack"}</span>
          </span>
          <span className="tabular-nums text-[10px] text-[#E5E8CE]/75">
            {formatClock(currentTime)} / {formatClock(duration)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 mt-0.5">
          <span className="text-xs font-medium text-[#FFFDF6] whitespace-nowrap">
            {track.title}, <span className="whitespace-nowrap">{track.artist}</span>
          </span>
          <span
            aria-hidden="true"
            className="flex items-end gap-[2px] h-3.5 w-4 shrink-0"
          >
            {[0, 0.2, 0.4, 0.1].map((delay, idx) => (
              <span
                key={idx}
                className={`w-[2.5px] rounded-full bg-[#E5E8CE] ${
                  isPlaying && !isMuted ? "eq-bar h-full" : "h-1.5 opacity-45"
                }`}
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </span>
        </div>

        <div
          aria-hidden="true"
          className="mt-1.5 w-full h-[2px] bg-[#E5E8CE]/20 overflow-hidden rounded-full"
        >
          <div
            className="h-full bg-[#789575] transition-[width] duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute" : "Mute"}
        className="flex items-center justify-center w-7 h-7 rounded-full hover:bg-[#789575]/35 text-[#E5E8CE] transition cursor-pointer shrink-0"
      >
        {isMuted ? (
          <VolumeX className="w-3.5 h-3.5" />
        ) : (
          <Volume2 className="w-3.5 h-3.5" />
        )}
      </button>
    </div>
  );
}
