"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Check,
  Copy,
  CreditCard,
  ExternalLink,
  Heart,
  MessageCircle,
  PenLine,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { SITE_COPY, SOCIAL_LINKS } from "@/data/site-content";

export function BookingSection() {
  const { locale, t } = useLanguage();
  const f = SITE_COPY.bookingSection.form;

  const [coupleNames, setCoupleNames] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["ballroom"]);
  const [dateVenue, setDateVenue] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [budget, setBudget] = useState("");
  const [notes, setNotes] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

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

  const summaryText =
    locale === "vi"
      ? [
          "THÔNG TIN ĐẶT LỊCH MC QUỲNH NHƯ",
          `Cô Dâu & Chú Rể: ${coupleNames || "Chưa điền"}`,
          `Liên hệ: ${contactInfo || "Chưa điền"}`,
          `Thể loại lễ: ${formattedTypes}`,
          `Ngày, giờ & Địa điểm: ${dateVenue || "Chưa điền"}`,
          `Số lượng khách dự kiến: ${guestCount || "Chưa điền"}`,
          `Ngân sách dự chi: ${budget || "Thoải mái trao đổi"}`,
          `Mong muốn đặc biệt: ${notes || "Không có"}`,
        ].join("\n")
      : [
          "WEDDING HOST INQUIRY FOR MC QUYNH NHU",
          `Couple Names: ${coupleNames || "Not specified"}`,
          `Contact: ${contactInfo || "Not specified"}`,
          `Ceremony Type: ${formattedTypes}`,
          `Date, Time & Venue: ${dateVenue || "Not specified"}`,
          `Estimated Guests: ${guestCount || "Not specified"}`,
          `MC Budget: ${budget || "Flexible"}`,
          `Special Requests: ${notes || "None"}`,
        ].join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setBurstKey((prev) => prev + 1);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback if clipboard API blocked
    }
  };

  const prepIcons = [Heart, Calendar, Users, CreditCard, PenLine];

  return (
    <section
      id="booking"
      className="relative w-full grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
    >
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

          <div className="flex flex-wrap gap-3">
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2F4A3B] hover:bg-[#789575] text-[#FFFDF6] text-xs sm:text-sm transition"
            >
              <span>Facebook</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={SOCIAL_LINKS.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2F4A3B] hover:bg-[#789575] text-[#FFFDF6] text-xs sm:text-sm transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Messenger</span>
            </a>
            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2F4A3B] hover:bg-[#789575] text-[#FFFDF6] text-xs sm:text-sm transition"
            >
              <span>TikTok</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2F4A3B] hover:bg-[#789575] text-[#FFFDF6] text-xs sm:text-sm transition"
            >
              <span>YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Right: ALWAYS VISIBLE Inline Booking Form on Warm Beige */}
      <div className="lg:col-span-7 bg-[#F5F1E6] text-[#1E352A] px-6 sm:px-12 lg:px-16 py-16 lg:py-20 relative">
        {submitted && (
          <motion.div
            key={burstKey}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="mb-8 p-6 sm:p-8 bg-[#E5E8CE] border border-[#789575]/45 relative overflow-hidden"
          >
            <Sparkles className="absolute top-4 right-4 w-6 h-6 text-[#5c7a59] animate-twinkle" />
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1E352A]">
              {t(f.successTitle)}
            </h3>
            <p className="mt-2 text-sm text-[#2F4A3B] text-pretty">
              {t(f.successDesc)}
            </p>

            <pre className="mt-4 p-4 bg-[#FFFDF6] text-[#1E352A] text-xs sm:text-sm whitespace-pre-wrap font-sans border border-[#789575]/25 leading-relaxed">
              {summaryText}
            </pre>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E352A] hover:bg-[#2F4A3B] text-[#FFFDF6] text-xs sm:text-sm font-medium transition cursor-pointer"
              >
                {copied ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copied ? t(f.copiedBtn) : t(f.copyBtn)}</span>
              </button>

              <a
                href={SOCIAL_LINKS.messenger}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#789575] hover:bg-[#5c7a59] text-[#FFFDF6] text-xs sm:text-sm font-medium transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t(f.sendMessenger)}</span>
              </a>

              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#789575] text-[#1E352A] hover:bg-[#F5F1E6] text-xs sm:text-sm font-medium transition"
              >
                <span>{t(f.sendFacebook)}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs sm:text-sm underline underline-offset-4 text-[#2F4A3B] hover:text-[#1E352A] ml-auto cursor-pointer"
              >
                {t(f.resetBtn)}
              </button>
            </div>
          </motion.div>
        )}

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

          <div>
            <label
              htmlFor="qn-date-venue"
              className="block text-xs sm:text-sm uppercase tracking-[0.14em] font-semibold text-[#2F4A3B] mb-2"
            >
              {t(f.dateLabel)}
            </label>
            <input
              id="qn-date-venue"
              type="text"
              required
              value={dateVenue}
              onChange={(e) => setDateVenue(e.target.value)}
              placeholder={t(f.datePlaceholder)}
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
