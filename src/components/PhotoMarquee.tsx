"use client";

import React from "react";

export interface MarqueePhoto {
  key: string;
  src: string;
  alt: string;
  objectPosition?: string;
}

// Alternating tilt for the polaroid-style cards
const TILTS = [-3, 2, -1.5, 3, -2.5, 1.5];
// Seconds per card, so long rows don't scroll faster than short ones
const SECONDS_PER_CARD = 4.5;
// Short lists are repeated so one copy is always wider than the viewport
const MIN_CARDS_PER_COPY = 10;

const EDGE_FADE =
  "linear-gradient(to right, transparent, black 10%, black 90%, transparent)";

export function PhotoMarquee({
  photos,
  direction = "left",
  tiltOffset = 0,
  onPhotoClick,
  className = "",
  cardClassName = "w-44 sm:w-60 lg:w-64",
}: {
  photos: MarqueePhoto[];
  direction?: "left" | "right";
  tiltOffset?: number;
  onPhotoClick?: (index: number) => void;
  className?: string;
  cardClassName?: string;
}) {
  if (photos.length === 0) return null;

  const repeat = Math.max(1, Math.ceil(MIN_CARDS_PER_COPY / photos.length));
  const copy = Array.from({ length: repeat }, () => photos).flat();

  return (
    <div
      className={`w-full overflow-hidden ${className}`}
      style={{ maskImage: EDGE_FADE, WebkitMaskImage: EDGE_FADE }}
    >
      <div
        className={`flex w-max py-6 sm:py-8 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
        style={{ animationDuration: `${copy.length * SECONDS_PER_CARD}s` }}
      >
        {/* Rendered twice so translateX(-50%) loops seamlessly */}
        {[0, 1].map((half) =>
          copy.map((photo, pos) => {
            const isClone = half === 1 || pos >= photos.length;
            const sourceIdx = pos % photos.length;
            const style = { rotate: `${TILTS[(pos + tiltOffset) % TILTS.length]}deg` };
            const cardClass = `group shrink-0 mx-2.5 sm:mx-4 p-2 sm:p-2.5 bg-white rounded-2xl shadow-[0_8px_24px_rgba(30,53,42,0.12)] transition-transform duration-500 hover:!rotate-0 hover:scale-105 ${cardClassName}`;
            const img = (
              <img
                src={photo.src}
                alt={isClone ? "" : photo.alt}
                loading="lazy"
                decoding="async"
                style={
                  photo.objectPosition
                    ? { objectPosition: photo.objectPosition }
                    : undefined
                }
                className="w-full aspect-[4/5] object-cover object-[center_20%] rounded-xl block"
              />
            );
            const key = `${half}-${pos}-${photo.key}`;

            return onPhotoClick ? (
              <button
                key={key}
                type="button"
                onClick={() => onPhotoClick(sourceIdx)}
                aria-hidden={isClone}
                tabIndex={isClone ? -1 : undefined}
                aria-label={photo.alt}
                className={`${cardClass} cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#789575]`}
                style={style}
              >
                {img}
              </button>
            ) : (
              <div key={key} aria-hidden={isClone} className={cardClass} style={style}>
                {img}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
