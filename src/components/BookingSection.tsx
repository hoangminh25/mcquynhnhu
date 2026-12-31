"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Check,
  Copy,
  CreditCard,
  Heart,
  PenLine,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { SocialIcon, SocialLinks } from "./SocialLinks";
import { SITE_COPY, SOCIAL_ICONS, SOCIAL_LINKS } from "@/data/site-content";

function getLocalTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const emptySubscribe = () => () => {};

function formatDisplayDate(iso: string, locale: "vi" | "en") {
  if (!iso) return locale === "vi" ? "Chưa chọn" : "Not specified";
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  return locale === "vi" ? `${parts[2]}/${parts[1]}/${parts[0]}` : iso;
}

export function BookingSection() {
  const { locale, t } = useLanguage();
  const f = SITE_COPY.bookingSection.form;

  const [coupleNames, setCoupleNames] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["ballroom"]);
  const [weddingDate, setWeddingDate] = useState("");
  const [weddingTime, setWeddingTime] = useState("");
  const [venue, setVenue] = useState("");
  const todayIso = useSyncExternalStore(
    emptySubscribe,
    getLocalTodayIso,
    () => ""
  );
  const [dateError, setDateError] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [budget, setBudget] = useState("");
  const [notes, setNotes] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const confirmationRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const toggleType = (id: string) => {
    setSelectedTypes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const formattedTypes =
    selectedTypes.length > 0
      ? selectedTypes
          .map((id) => {
            const match = f.types.find((item) => item.id === id);
            return match ? (locale === "vi" ? match.vi : match.en) : id;
          })
          .join(", ")
      : locale === "vi"
      ? "Chưa chọn cụ thể"
      : "To be discussed";

  const formattedDate = formatDisplayDate(weddingDate, locale);

  const summaryText =
    locale === "vi"
      ? [
          "THÔNG TIN ĐẶT LỊCH MC QUỲNH NHƯ",
          `Cô Dâu & Chú Rể: ${coupleNames || "Chưa điền"}`,
          `Liên hệ: ${contactInfo || "Chưa điền"}`,
          `Thể loại lễ: ${formattedTypes}`,
          `Ngày tổ chức: ${formattedDate}`,
          `Giờ dự kiến: ${weddingTime || "Chưa điền"}`,
          `Địa điểm dự kiến: ${venue || "Chưa điền"}`,
          `Số lượng khách dự kiến: ${guestCount || "Chưa điền"}`,
          `Ngân sách dự chi: ${budget || "Thoải mái trao đổi"}`,
          `Mong muốn đặc biệt: ${notes || "Không có"}`,
        ].join("\n")
      : [
          "WEDDING HOST INQUIRY FOR MC QUYNH NHU",
          `Couple Names: ${coupleNames || "Not specified"}`,
          `Contact: ${contactInfo || "Not specified"}`,
          `Ceremony Type: ${formattedTypes}`,
          `Wedding Date: ${formattedDate}`,
          `Estimated Time: ${weddingTime || "Not specified"}`,
          `Venue: ${venue || "Not specified"}`,
          `Estimated Guests: ${guestCount || "Not specified"}`,
          `MC Budget: ${budget || "Flexible"}`,
          `Special Requests: ${notes || "None"}`,
        ].join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const minDate = todayIso || getLocalTodayIso();
    if (!weddingDate || weddingDate < minDate) {
      setDateError(t(f.pastDateError));
      setSubmitted(false);
      return;
    }
    setDateError("");
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    setCopied(false);
    setHasCopied(false);
    setSubmitted(true);
    setBurstKey((prev) => prev + 1);
    window.requestAnimationFrame(() => {
      confirmationRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const handleCopy = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summaryText);
        ok = true;
      }
    } catch {
      // Fallback below
    }
    if (!ok) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = summaryText;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        // Still advance guided CTA step on click
      }
    }
    setHasCopied(true);
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2600);
  };

  const prepIcons = [Heart, Calendar, Users, CreditCard, PenLine];

  return (
    <section
      id="booking"
      className="relative w-full grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
    >
      {/* Full-width confirmation banner on submit */}
      {submitted && (
        <motion.div
          ref={confirmationRef}
          key={burstKey}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-12 bg-[#E5E8CE] border-b border-[#789575]/45 px-5 sm:px-8 lg:px-8 py-8 sm:py-10 relative overflow-hidden scroll-mt-24"
        >
          <Sparkles className="absolute top-6 right-6 w-6 h-6 text-[#5c7a59] animate-twinkle" />
          <div className="max-w-[1360px] mx-auto">
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1E352A]">
              {t(f.successTitle)}
            </h3>
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
              className="booking-highlight-bar mt-3.5 inline-flex max-w-full items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#1E352A] via-[#284738] to-[#1E352A] border border-[#D4C38A]/80 text-[#FFFDF6]"
            >
              <Sparkles className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 text-[#EFE3B8] shrink-0 animate-twinkle" />
              <p className="relative z-10 text-sm sm:text-base lg:text-[clamp(0.95rem,1.18vw,1.15rem)] font-semibold tracking-[0.01em] text-[#FFFDF6] [text-shadow:0_1px_10px_rgba(235,224,178,0.28)] lg:whitespace-nowrap leading-snug">
                {t(f.successDesc)}
              </p>
            </motion.div>

            <pre className="mt-5 p-4 sm:p-5 bg-[#FFFDF6] text-[#1E352A] text-xs sm:text-sm whitespace-pre-wrap font-sans border border-[#789575]/25 leading-relaxed">
              {summaryText}
            </pre>

            <div className="mt-5 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                data-booking-action="copy"
                onClick={handleCopy}
                className={
                  !hasCopied
                    ? "booking-cta-highlight inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#1E352A] via-[#2B4D3C] to-[#1E352A] hover:from-[#264335] hover:to-[#264335] border-2 border-[#D4C38A] text-[#FFFDF6] text-sm sm:text-base font-semibold tracking-[0.01em] transition-all duration-300 cursor-pointer"
                    : "inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E352A]/85 hover:bg-[#1E352A] border border-[#1E352A]/20 text-[#FFFDF6] text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer"
                }
              >
                {copied ? (
                  <Check className="relative z-10 w-4 h-4" />
                ) : (
                  <Copy className="relative z-10 w-4 h-4" />
                )}
                <span className="relative z-10">
                  {copied ? t(f.copiedBtn) : t(f.copyBtn)}
                </span>
              </button>

              <a
                href={SOCIAL_LINKS.messenger}
                target="_blank"
                rel="noopener noreferrer"
                data-booking-action="messenger"
                className={
                  hasCopied
                    ? "booking-cta-highlight inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#1E352A] via-[#2B4D3C] to-[#1E352A] hover:from-[#264335] hover:to-[#264335] border-2 border-[#D4C38A] text-[#FFFDF6] text-sm sm:text-base font-semibold tracking-[0.01em] transition-all duration-300"
                    : "inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#789575]/85 hover:bg-[#5c7a59] text-[#FFFDF6] text-xs sm:text-sm font-medium transition-all duration-300 opacity-85 hover:opacity-100"
                }
              >
                <SocialIcon
                  src={SOCIAL_ICONS.messenger}
                  className="relative z-10 w-6 h-6"
                />
                <span className="relative z-10">{t(f.sendMessenger)}</span>
              </a>

              <a
                href={SOCIAL_LINKS.zalo}
                target="_blank"
                rel="noopener noreferrer"
                data-booking-action="zalo"
                className={
                  hasCopied
                    ? "booking-cta-highlight inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#3D634B] via-[#4F7B5E] to-[#3D634B] hover:from-[#32543F] hover:to-[#32543F] border-2 border-[#D4C38A] text-[#FFFDF6] text-sm sm:text-base font-semibold tracking-[0.01em] transition-all duration-300"
                    : "inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#789575]/75 text-[#1E352A] hover:bg-[#F5F1E6] text-xs sm:text-sm font-medium transition-all duration-300 opacity-85 hover:opacity-100"
                }
              >
                <SocialIcon
                  src={SOCIAL_ICONS.zalo}
                  className="relative z-10 w-6 h-6"
                />
                <span className="relative z-10">{t(f.sendZalo)}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  if (copyTimerRef.current !== null) {
                    window.clearTimeout(copyTimerRef.current);
                    copyTimerRef.current = null;
                  }
                  setCopied(false);
                  setHasCopied(false);
                  setSubmitted(false);
                }}
                className="text-xs sm:text-sm underline underline-offset-4 text-[#2F4A3B] hover:text-[#1E352A] ml-auto cursor-pointer"
              >
                {t(f.resetBtn)}
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Left: Deep Botanical Green Prep Checklist & Direct Social Channels */}
      <div className="lg:col-span-5 bg-[#1E352A] text-[#F5F1E6] px-6 sm:px-12 lg:px-14 py-16 lg:py-20 flex flex-col justify-between relative">
        <div>
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#A7BF9E] font-semibold mb-3">
            <Sparkles className="w-4 h-4 animate-twinkle" />
            <span>{t(SITE_COPY.bookingSection.eyebrow)}</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#FFFDF6] leading-tight text-balance">
            {t(SITE_COPY.bookingSection.heading)}
          </h2>

          <p className="mt-6 text-sm sm:text-base text-[#E5E8CE] font-medium">
            {t(SITE_COPY.bookingSection.prepTitle)}
          </p>

          <ul className="mt-5 space-y-3.5">
            {SITE_COPY.bookingSection.prepItems.map((item, idx) => {
              const Icon = prepIcons[idx] ?? Sparkles;
              return (
                <li
                  key={item.en}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#F5F1E6]/90"
                >
                  <span className="mt-0.5 flex items-center justify-center w-7 h-7 rounded-full bg-[#789575]/35 text-[#E5E8CE] shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-pretty">{t(item)}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-12 pt-8 border-t border-[#E5E8CE]/20">
          <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#E5E8CE]/85 mb-4">
            {t(SITE_COPY.bookingSection.socialTitle)}
          </p>

          <SocialLinks
            exclude={["tiktok"]}
            iconClassName="w-8 h-8"
            linkClassName="gap-3 pl-2 pr-5 py-2 rounded-full bg-[#FFFDF6] hover:bg-[#E5E8CE] text-[#1E352A] text-sm sm:text-base font-medium shadow-md transition"
          />
        </div>
      </div>

      {/* Right: ALWAYS VISIBLE Inline Booking Form on Warm Beige */}
      <div className="lg:col-span-7 bg-[#F5F1E6] text-[#1E352A] px-6 sm:px-12 lg:px-16 py-16 lg:py-20 relative">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="qn-couple-names"
                className="block text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold text-[#2F4A3B] mb-2"
              >
                {t(f.coupleLabel)}
              </label>
              <input
                id="qn-couple-names"
                type="text"
                required
                value={coupleNames}
                onChange={(e) => setCoupleNames(e.target.value)}
                placeholder={t(f.couplePlaceholder)}
                className="w-full px-4 py-3 bg-[#FFFDF6] border border-[#789575]/40 text-[#1E352A] placeholder:text-[#789575]/70 text-sm focus:outline-none focus:border-[#1E352A] transition"
              />
            </div>

            <div>
              <label
                htmlFor="qn-contact"
                className="block text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold text-[#2F4A3B] mb-2"
              >
                {t(f.contactLabel)}
              </label>
              <input
                id="qn-contact"
                type="text"
                required
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder={t(f.contactPlaceholder)}
                className="w-full px-4 py-3 bg-[#FFFDF6] border border-[#789575]/40 text-[#1E352A] placeholder:text-[#789575]/70 text-sm focus:outline-none focus:border-[#1E352A] transition"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold text-[#2F4A3B] mb-2.5">
              {t(f.typeLabel)}
            </span>
            <div className="flex flex-wrap gap-2.5">
              {f.types.map((item) => {
                const checked = selectedTypes.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleType(item.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition cursor-pointer ${
                      checked
                        ? "bg-[#789575] border-[#789575] text-[#FFFDF6] shadow-sm"
                        : "bg-[#FFFDF6] border-[#789575]/40 text-[#2F4A3B] hover:border-[#1E352A]"
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5" />}
                    <span>{locale === "vi" ? item.vi : item.en}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="qn-date"
                className="block text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold text-[#2F4A3B] mb-2"
              >
                {t(f.weddingDateLabel)}
              </label>
              <input
                id="qn-date"
                type="date"
                required
                min={todayIso || undefined}
                value={weddingDate}
                onChange={(e) => {
                  const val = e.target.value;
                  setWeddingDate(val);
                  if (dateError && val && (!todayIso || val >= todayIso)) {
                    setDateError("");
                  }
                }}
                className="w-full px-4 py-3 bg-[#FFFDF6] border border-[#789575]/40 text-[#1E352A] text-sm focus:outline-none focus:border-[#1E352A] transition"
              />
              {dateError && (
                <p role="alert" className="mt-1.5 text-xs text-red-700 font-medium">
                  {dateError}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="qn-time"
                className="block text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold text-[#2F4A3B] mb-2"
              >
                {t(f.weddingTimeLabel)}
              </label>
              <input
                id="qn-time"
                type="time"
                value={weddingTime}
                onChange={(e) => setWeddingTime(e.target.value)}
                className="w-full px-4 py-3 bg-[#FFFDF6] border border-[#789575]/40 text-[#1E352A] text-sm focus:outline-none focus:border-[#1E352A] transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="qn-venue"
              className="block text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold text-[#2F4A3B] mb-2"
            >
              {t(f.venueLabel)}
            </label>
            <input
              id="qn-venue"
              type="text"
              required
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              placeholder={t(f.venuePlaceholder)}
              className="w-full px-4 py-3 bg-[#FFFDF6] border border-[#789575]/40 text-[#1E352A] placeholder:text-[#789575]/70 text-sm focus:outline-none focus:border-[#1E352A] transition"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="qn-guests"
                className="block text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold text-[#2F4A3B] mb-2"
              >
                {t(f.guestsLabel)}
              </label>
              <input
                id="qn-guests"
                type="text"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder={t(f.guestsPlaceholder)}
                className="w-full px-4 py-3 bg-[#FFFDF6] border border-[#789575]/40 text-[#1E352A] placeholder:text-[#789575]/70 text-sm focus:outline-none focus:border-[#1E352A] transition"
              />
            </div>

            <div>
              <label
                htmlFor="qn-budget"
                className="block text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold text-[#2F4A3B] mb-2"
              >
                {t(f.budgetLabel)}
              </label>
              <input
                id="qn-budget"
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder={t(f.budgetPlaceholder)}
                className="w-full px-4 py-3 bg-[#FFFDF6] border border-[#789575]/40 text-[#1E352A] placeholder:text-[#789575]/70 text-sm focus:outline-none focus:border-[#1E352A] transition"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="qn-notes"
              className="block text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold text-[#2F4A3B] mb-2"
            >
              {t(f.notesLabel)}
            </label>
            <textarea
              id="qn-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t(f.notesPlaceholder)}
              className="w-full px-4 py-3 bg-[#FFFDF6] border border-[#789575]/40 text-[#1E352A] placeholder:text-[#789575]/70 text-sm focus:outline-none focus:border-[#1E352A] transition resize-y"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="btn-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#789575] hover:bg-[#5c7a59] text-[#FFFDF6] text-sm sm:text-base font-medium shadow-lg transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{t(f.submitBtn)}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
