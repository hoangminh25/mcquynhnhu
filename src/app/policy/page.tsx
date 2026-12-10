"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { BRAND_ASSETS } from "@/data/site-content";

const POLICY_SECTIONS = [
  {
    id: "booking-flow",
    title: {
      vi: "1. Quy trình tư vấn và giữ lịch",
      en: "1. Consultation & Date Reservation Process",
    },
    body: {
      vi: "Sau khi nhận được thông tin ngày cưới, địa điểm, số lượng khách và thể loại lễ của hai bạn, Quỳnh Như sẽ kiểm tra lịch trống trong vòng 24 giờ và sắp xếp một buổi trao đổi trực tiếp hoặc trực tuyến để lắng nghe câu chuyện tình yêu của cặp đôi.",
      en: "Within 24 hours of receiving your date, venue, guest estimate and ceremony type, Quynh Nhu checks availability and schedules a complimentary discovery call to understand your story and wedding vision.",
    },
  },
  {
    id: "script-prep",
    title: {
      vi: "2. Biên soạn kịch bản Love Story độc bản",
      en: "2. Custom Bilingual Love Story & Timeline",
    },
    body: {
      vi: "Mỗi lễ cưới đều được chuẩn bị kịch bản riêng bằng tiếng Việt và tiếng Anh dựa trên hành trình yêu thương, văn hóa hai bên gia đình và danh sách nghi thức thống nhất. Timeline chi tiết và các cue âm thanh được rà soát cùng Wedding Planner trước ngày cưới.",
      en: "Every ceremony script is uniquely authored in both Vietnamese and English around your love story, family customs, and chosen rituals. Final timelines and sound cues are aligned closely with your wedding planner ahead of the celebration.",
    },
  },
  {
    id: "deposit-change",
    title: {
      vi: "3. Xác nhận lịch và thay đổi thời gian",
      en: "3. Booking Confirmation & Date Adjustments",
    },
    body: {
      vi: "Lịch dẫn được khóa chính thức ngay khi hai bên xác nhận thỏa thuận đặt cọc giữ ngày. Trong trường hợp bất khả kháng cần dời ngày tổ chức, Quỳnh Như luôn ưu tiên hỗ trợ chuyển đổi sang lịch trống gần nhất phù hợp với hai bạn.",
      en: "Your wedding date is exclusively locked upon booking confirmation and deposit agreement. If unforeseen circumstances require a schedule adjustment, priority support is given to move your booking to the next available date.",
    },
  },
  {
    id: "privacy",
    title: {
      vi: "4. Bảo mật thông tin & hình ảnh",
      en: "4. Privacy of Personal Stories & Imagery",
    },
    body: {
      vi: "Mọi thông tin cá nhân, số điện thoại, chi tiết ngân sách và câu chuyện riêng tư mà Cô Dâu Chú Rể chia sẻ chỉ phục vụ cho việc chuẩn bị lễ cưới. Hình ảnh sự kiện chỉ được chia sẻ lên portfolio khi có sự đồng thuận của cặp đôi.",
      en: "All personal contact details, budgets, and private family stories shared during preparation are kept strictly confidential and used solely for hosting your wedding.",
    },
  },
];

export default function PolicyPage() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="min-h-screen bg-[#F5F1E6] text-[#1E352A] flex flex-col">
      <header className="w-full px-6 sm:px-12 lg:px-16 h-20 flex items-center justify-between border-b border-[#789575]/25 bg-[#F5F1E6]/95">
        <Link href="/" className="flex items-center gap-3">
          <img
            src={BRAND_ASSETS.logoDark}
            alt="MC Quynh Nhu"
            className="h-12 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center gap-4">
          <div className="flex items-center rounded-full p-0.5 text-xs font-medium bg-[#EDE6D6] border border-[#789575]/35">
            <button
              type="button"
              onClick={() => setLocale("vi")}
              className={`px-2.5 py-1 rounded-full cursor-pointer ${
                locale === "vi" ? "bg-[#789575] text-[#FFFDF6]" : ""
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`px-2.5 py-1 rounded-full cursor-pointer ${
                locale === "en" ? "bg-[#789575] text-[#FFFDF6]" : ""
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E352A] text-[#FFFDF6] text-xs sm:text-sm font-medium hover:bg-[#2F4A3B] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{locale === "vi" ? "Trang chủ" : "Back Home"}</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 w-full px-6 sm:px-12 lg:px-16 py-16 lg:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sticky Table of Contents (per hoanganh-web-design) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#5c7a59] font-semibold mb-3">
              <Sparkles className="w-4 h-4" />
              <span>
                {locale === "vi" ? "Chính sách dịch vụ" : "Service Policy"}
              </span>
            </div>
            <h1 className="font-editorial text-4xl font-semibold text-[#1E352A] leading-tight text-balance">
              {locale === "vi"
                ? "Quy trình Đặt lịch & Chính sách Làm việc"
                : "Booking Process & Working Policy"}
            </h1>
            <nav className="mt-8 space-y-2.5 border-l-2 border-[#789575]/35 pl-4">
              {POLICY_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block text-sm text-[#2F4A3B] hover:text-[#1E352A] font-medium transition py-1"
                >
                  {locale === "vi" ? sec.title.vi : sec.title.en}
                </a>
              ))}
            </nav>
          </aside>

          {/* Right Readable Content */}
          <div className="lg:col-span-8 space-y-10 max-w-[72ch]">
            {POLICY_SECTIONS.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="pb-8 border-b border-[#789575]/20"
              >
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1E352A]">
                  {locale === "vi" ? sec.title.vi : sec.title.en}
                </h2>
                <p className="mt-3 text-base text-[#2F4A3B] leading-[1.75] text-pretty">
                  {locale === "vi" ? sec.body.vi : sec.body.en}
                </p>
              </section>
            ))}

            <div className="pt-4">
              <Link
                href="/#booking"
                className="btn-shimmer inline-flex items-center px-7 py-3.5 rounded-full bg-[#789575] hover:bg-[#5c7a59] text-[#FFFDF6] text-sm font-medium transition"
              >
                {locale === "vi"
                  ? "Đi tới biểu mẫu đặt lịch"
                  : "Proceed to Booking Form"}
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
