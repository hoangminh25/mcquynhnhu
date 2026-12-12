import React from "react";
import { SOCIAL_ICONS, SOCIAL_LINKS } from "@/data/site-content";

export const SOCIAL_CHANNELS = [
  { id: "messenger", label: "Messenger", href: SOCIAL_LINKS.messenger, icon: SOCIAL_ICONS.messenger },
  { id: "zalo", label: "Zalo", href: SOCIAL_LINKS.zalo, icon: SOCIAL_ICONS.zalo },
  { id: "tiktok", label: "TikTok", href: SOCIAL_LINKS.tiktok, icon: SOCIAL_ICONS.tiktok },
] as const;

export function SocialIcon({ src, className = "w-5 h-5" }: { src: string; className?: string }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className={`${className} object-contain shrink-0`}
    />
  );
}

export function SocialLinks({
  className = "",
  linkClassName = "",
  iconClassName,
  exclude = [],
}: {
  className?: string;
  linkClassName?: string;
  iconClassName?: string;
  exclude?: (typeof SOCIAL_CHANNELS)[number]["id"][];
}) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {SOCIAL_CHANNELS.filter((ch) => !exclude.includes(ch.id)).map((ch) => (
        <a
          key={ch.id}
          href={ch.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 ${linkClassName}`}
        >
          <SocialIcon src={ch.icon} className={iconClassName} />
          <span>{ch.label}</span>
        </a>
      ))}
    </div>
  );
}
