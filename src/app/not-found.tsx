"use client";

import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { BRAND_ASSETS } from "@/data/site-content";
import { SparkleCanvas } from "@/components/SparkleCanvas";

export default function NotFound() {
  const { locale } = useLanguage();

  return (
    <main className="relative min-h-screen w-full bg-[#F5F1E6] text-[#1E352A] flex flex-col items-center justify-center px-6 text-center overflow-hidden">
      <SparkleCanvas />

      <div className="relative z-10 max-w-xl flex flex-col items-center">
        <img
          src={BRAND_ASSETS.logoColor}
          alt="MC Quynh Nhu Logo"
          className="h-20 w-auto object-contain mb-8"
        />

        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#5c7a59] font-semibold mb-2">
          <Sparkles className="w-4 h-4 animate-twinkle" />
          <span>404</span>
        </div>

        <h1 className="font-editorial text-5xl sm:text-6xl font-semibold text-[#1E352A] text-balance">
          {locale === "vi"
            ? "Không tìm thấy trang này"
            : "This page could not be found"}
        </h1>

        <p className="mt-4 text-base text-[#2F4A3B] text-pretty">
          {locale === "vi"
            ? "Đường dẫn bạn truy cập có thể đã thay đổi. Hãy quay lại trang chủ để khám phá hành trình dẫn lễ và đặt lịch cùng Quỳnh Như."
            : "The link you followed may have moved. Return home to explore wedding reels, full bleed galleries, and date availability."}
        </p>

        <Link
          href="/"
          className="btn-shimmer mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#789575] hover:bg-[#5c7a59] text-[#FFFDF6] text-sm font-medium shadow-lg transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{locale === "vi" ? "Về Trang Chủ" : "Back to Home"}</span>
        </Link>
      </div>
    </main>
  );
}
