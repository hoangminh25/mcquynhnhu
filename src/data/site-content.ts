import manifest from "./assets-manifest.json";
import type { LocalizedText } from "@/components/LanguageContext";

export interface ManifestPhoto {
  id: string;
  driveId: string;
  originalName: string;
  title: string;
  src: string;
  width: number;
  height: number;
  albumSlug?: string;
  albumTitle?: string;
}

export interface ManifestVideo {
  id: string;
  driveId: string;
  originalName: string;
  title: string;
  album?: string;
  src: string;
  width: number;
  height: number;
  isVideo: boolean;
  embedUrl: string;
  videoSrc?: string;
  duration?: number;
  sourceFolder: string;
}

export interface ManifestFeedback {
  id: string;
  driveId: string;
  originalName: string;
  title: string;
  src: string;
  width: number;
  height: number;
  isVideo: boolean;
  embedUrl: string | null;
  videoSrc?: string | null;
  duration?: number;
}

export interface CuratedVideo extends ManifestVideo {
  localizedTitle: LocalizedText;
  category: "vows" | "gia_tien" | "reception" | "gameshow";
  videoSrc: string;
}

export interface CuratedFeedback extends ManifestFeedback {
  coupleName: LocalizedText;
  ceremonyContext: LocalizedText;
  quote: LocalizedText;
  videoSrc: string | null;
}

export interface CuratedPartner {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  isWhiteOnTransparent?: boolean;
}

export interface CuratedAlbum {
  slug: string;
  title: LocalizedText;
  categoryLabel: LocalizedText;
  photos: ManifestPhoto[];
}

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/mcquynhnhu2708/",
  tiktok: "https://www.tiktok.com/@nhuweddinghost",
  youtube:
    "https://www.youtube.com/watch?v=LqD-PvEsAbA&list=PLL80CTilTDc7XHgu0CVE8xOmc80G51VQF",
  messenger: "https://m.me/mcquynhnhu2708",
  zaloSearch: "https://zalo.me/",
  audioSrc: "/api/audio/perfect",
};

export const BRAND_ASSETS = {
  coverHero:
    manifest.brandAssets.find((b) => b.id === "cover-opt2")?.src ??
    "/images/brand/cover-opt2.png",
  aboutSquareCover:
    manifest.brandAssets.find((b) => b.id === "hinh-1-1")?.src ??
    "/images/brand/hinh-1-1.png",
  logoColor:
    manifest.brandAssets.find((b) => b.id === "logo-mau")?.src ??
    "/images/brand/logo-mau.png",
  logoWhite:
    manifest.brandAssets.find((b) => b.id === "logo-trang")?.src ??
    "/images/brand/logo-trang.png",
  logoDark:
    manifest.brandAssets.find((b) => b.id === "logo-den")?.src ??
    "/images/brand/logo-den.png",
};

export const AWARD_ASSET = manifest.awardFeature;

export const SITE_COPY = {
  nav: {
    about: { vi: "Câu Chuyện", en: "About" },
    services: { vi: "Dịch Vụ", en: "Services" },
    gallery: { vi: "Khoảnh Khắc", en: "Gallery" },
    videos: { vi: "Video Dẫn", en: "Showreel" },
    feedback: { vi: "Cảm Nhận", en: "Testimonials" },
    booking: { vi: "Đặt Lịch", en: "Book Now" },
  },
  hero: {
    badge: {
      vi: "Á Quân Vietnam Wedding Host 2026",
      en: "1st Runner Up Vietnam Wedding Host 2026",
    },
    welcome: {
      vi: "MC Song Ngữ Tiệc Cưới & Sự Kiện",
      en: "Bilingual Wedding Host & Storyteller",
    },
    tagline: {
      vi: "Chạm vào cảm xúc, Kết nối đa nền văn hóa.",
      en: "Touching hearts, Bridging cultures together.",
    },
    quote: {
      vi: "Không khoảng cách, không rào cản ngôn ngữ, chỉ còn niềm vui trọn vẹn và cảm xúc chân thành.",
      en: "No distance, no language barrier, just pure joy and genuine emotions.",
    },
    stats: [
      {
        value: "6+ Năm",
        valueEn: "6+ Years",
        label: { vi: "Kinh nghiệm dẫn dắt", en: "Hosting experience" },
      },
      {
        value: "300+",
        valueEn: "300+",
        label: {
          vi: "Cặp đôi Việt và quốc tế",
          en: "Vietnamese and international couples",
        },
      },
      {
        value: "Anh / Việt",
        valueEn: "EN / VI",
        label: {
          vi: "Song ngữ tự nhiên chuẩn xác",
          en: "Seamless bilingual fluency",
        },
      },
    ],
    ctaPrimary: { vi: "Đặt Lịch Tư Vấn Ngay", en: "Reserve Your Date" },
    ctaSecondary: { vi: "Xem Video Thực Tế", en: "Watch Hosting Reels" },
  },
  about: {
    eyebrow: { vi: "Về Quỳnh Như", en: "Meet Quynh Nhu" },
    heading: {
      vi: "Xin chào các cặp Dâu Rể tương lai, mình là Quỳnh Như",
      en: "Welcome to all couples to be, I am Quynh Nhu",
    },
    lead: {
      vi: "Mình tin rằng mỗi chuyện tình đều mang một dấu ấn độc bản và nhiều kỷ niệm đáng nhớ, không theo bất kỳ khuôn mẫu có sẵn nào. Khi đồng hành cùng hai bạn trong ngày trọng đại, Như sẽ:",
      en: "Because every love story is distinct, with no set formula, here is how I bring your wedding vision to life:",
    },
    pillars: [
      {
        title: {
          vi: "Chạm đến cảm xúc qua Love Story độc bản",
          en: "Personalize Your Love Story",
        },
        body: {
          vi: "Dẫn dắt câu chuyện tình yêu bằng lối kể nhẹ nhàng, tinh tế và giàu cảm xúc.",
          en: "Crafting your genuine moments into an intimate narrative told with warmth and sincerity.",
        },
      },
      {
        title: {
          vi: "Kết nối đa nền văn hóa",
          en: "Bridge Cultures & Hearts",
        },
        body: {
          vi: "Chuyển ngữ Anh và Việt mượt mà, kéo gần khoảng cách giữa hai bên gia đình và bạn bè quốc tế.",
          en: "Effortless English and Vietnamese transitions so every guest feels included and deeply connected.",
        },
      },
      {
        title: {
          vi: "Tư vấn nội dung & timeline",
          en: "Consult on Flow & Concepts",
        },
        body: {
          vi: "Cùng hai bạn xây dựng timeline hợp lý, tinh chỉnh nghi thức lễ và thiết kế minigame đúng tinh thần bữa tiệc.",
          en: "Partnering with you to shape the timeline, refine ceremony rituals, and curate games tailored to your vibe.",
        },
      },
    ],
  },
  award: {
    eyebrow: { vi: "Dấu Ấn Nghề Nghiệp", en: "Professional Recognition" },
    heading: {
      vi: "Á Quân & Top 3 Vietnam Wedding Host 2026",
      en: "1st Runner Up & Top 3 Vietnam Wedding Host 2026",
    },
    description: {
      vi: "Được vinh danh tại cuộc thi Vietnam Wedding Host 2026 do Maison VH tổ chức là nguồn động lực để Quỳnh Như tiếp tục giữ vững sự chỉn chu trong từng kịch bản song ngữ, trân trọng từng nghi thức gia đình và truyền trọn năng lượng tích cực đến mọi khách mời.",
      en: "Honored among the Top 3 and as 1st Runner Up at Vietnam Wedding Host 2026 by Maison VH, Quynh Nhu continues bringing heartfelt storytelling, bilingual precision, and joyful warmth to every celebration.",
    },
    highlights: [
      { vi: "Top 3 chung cuộc", en: "Top 3 Grand Finalist" },
      { vi: "Á Quân năm 2026", en: "2026 Runner Up Title" },
      { vi: "Chứng nhận từ Maison VH", en: "Presented by Maison VH" },
    ],
  },
  servicesSection: {
    eyebrow: { vi: "Dịch Vụ Đồng Hành", en: "Wedding Hosting Services" },
    heading: {
      vi: "Đa dạng không gian cưới, một tâm thế chỉn chu",
      en: "Four Distinct Wedding Atmospheres, One Dedicated Host",
    },
  },
  gallerySection: {
    eyebrow: { vi: "Khoảnh Khắc Trọn Vẹn", en: "Full Bleed Visual Archive" },
    heading: {
      vi: "Trọn bộ album tiệc cưới và chân dung",
      en: "Every Wedding Celebration & Editorial Portrait",
    },
    subtitle: {
      vi: "Toàn bộ hình ảnh thực tế không cắt khung, ghi lại trọn vẹn khoảnh khắc tại các lễ đường, tiệc ngoài trời và lễ gia tiên.",
      en: "Edge to edge photography capturing every heartfelt ceremony, intimate vow, and joyful celebration.",
    },
    allTab: { vi: "Tất cả hình ảnh", en: "All Photos" },
    editorialTab: { vi: "Chân dung & Sự kiện", en: "Editorial Portraits" },
  },
  videoSection: {
    eyebrow: { vi: "Video Thực Tế", en: "Live Hosting Reels" },
    heading: {
      vi: "Lắng nghe nhịp dẫn và năng lượng trên sân khấu",
      en: "Experience the Voice, Pacing & Stage Presence",
    },
    subtitle: {
      vi: "Tổng hợp đầy đủ 20 đoạn phim thực tế từ lễ Vows hoàn toàn bằng tiếng Anh, lễ Gia Tiên hai họ đến Gameshow khuấy động tiệc tối.",
      en: "Watch all 20 live ceremony reels covering English vows, bilingual tea ceremonies, ballroom receptions, and lively after parties.",
    },
    tabs: [
      { id: "all", label: { vi: "Tất cả (20)", en: "All Reels (20)" } },
      { id: "vows", label: { vi: "Lễ Vows & Nghi Lễ", en: "Vows & Ceremonies" } },
      { id: "gia_tien", label: { vi: "Lễ Gia Tiên", en: "Tea Ceremonies" } },
      { id: "reception", label: { vi: "Tiệc Tối & Ballroom", en: "Ballroom & Receptions" } },
      { id: "gameshow", label: { vi: "Gameshow & Tung Hoa", en: "Gameshows & Party" } },
    ],
  },
  feedbackSection: {
    eyebrow: { vi: "Tình Cảm Từ Dâu Rể", en: "Words From My Couples" },
    heading: {
      vi: "Những tin nhắn và chia sẻ chân thành sau ngày cưới",
      en: "Heartfelt Messages & Video Reflections After the Big Day",
    },
    subtitle: {
      vi: "Niềm tin của hai bên gia đình cùng nụ cười rạng rỡ của cô dâu, chú rể và khách mời chính là thước đo quý giá nhất.",
      en: "Real messages and video testimonials shared by Vietnamese and international couples and their loved ones.",
    },
    watchVideo: { vi: "Xem Video Feedback", en: "Watch Video Testimonial" },
    zoomCard: { vi: "Phóng lớn tin nhắn", en: "View Full Message" },
  },
  brandsSection: {
    eyebrow: { vi: "Thương Hiệu Đồng Hành", en: "Corporate Trust & Collaborations" },
    heading: {
      vi: "Những nhãn hàng lớn đã tin tưởng hợp tác",
      en: "Brands That Have Collaborated With Quynh Nhu",
    },
  },
  bookingSection: {
    eyebrow: { vi: "Kết Nối & Đặt Lịch", en: "Availability & Inquiry" },
    heading: {
      vi: "Hẹn gặp bạn vào ngày đáng nhớ",
      en: "See you on your wedding day!",
    },
    prepTitle: {
      vi: "Hai bạn hãy chuẩn bị sẵn những thông tin sau:",
      en: "Please share the following details to get us started:",
    },
    prepItems: [
      {
        vi: "Thể loại lễ (Vows / Tiệc tối / Gia tiên / Kết hợp)",
        en: "Ceremony type (Vows / Reception / Traditional Tea Ceremony)",
      },
      {
        vi: "Ngày, giờ tổ chức & Địa điểm dự kiến",
        en: "Wedding date, time & venue",
      },
      {
        vi: "Số lượng khách mời dự kiến",
        en: "Estimated number of guests",
      },
      {
        vi: "Ngân sách dự chi cho MC (nếu có)",
        en: "Estimated MC budget (optional)",
      },
      {
        vi: "Những mong muốn đặc biệt của Dâu Rể",
        en: "Special wishes, rituals or bilingual needs",
      },
    ],
    socialTitle: {
      vi: "Ghé thăm và nhắn tin trực tiếp với Quỳnh Như tại:",
      en: "Connect directly with Quynh Nhu via:",
    },
    form: {
      coupleLabel: { vi: "Tên Cô Dâu & Chú Rể", en: "Couple Names" },
      couplePlaceholder: {
        vi: "Ví dụ: Minh Anh & David",
        en: "Example: Minh Anh & David",
      },
      contactLabel: {
        vi: "Số điện thoại / Zalo / Email",
        en: "Phone / Zalo / Email",
      },
      contactPlaceholder: {
        vi: "Số Zalo hoặc email liên hệ nhanh",
        en: "Your phone, WhatsApp, Zalo or email",
      },
      typeLabel: { vi: "Thể loại lễ cần MC", en: "Ceremony Type" },
      types: [
        { id: "ballroom", vi: "Tiệc cưới Ballroom", en: "Ballroom Reception" },
        { id: "vows", vi: "Lễ Vows / Intimate", en: "Intimate & Vows" },
        { id: "giatien", vi: "Lễ Gia Tiên", en: "Tea Ceremony" },
        { id: "gameshow", vi: "Gameshow & After Party", en: "Gameshow & Party" },
      ],
      dateLabel: { vi: "Ngày, giờ & Địa điểm", en: "Date, Time & Venue" },
      datePlaceholder: {
        vi: "Ví dụ: Tối 18/10/2026 tại White Palace, TP.HCM",
        en: "Example: Oct 18, 2026 evening at White Palace, HCMC",
      },
      guestsLabel: { vi: "Số lượng khách dự kiến", en: "Estimated Guests" },
      guestsPlaceholder: { vi: "Ví dụ: 250 khách", en: "Example: 250 guests" },
      budgetLabel: {
        vi: "Ngân sách dự chi (không bắt buộc)",
        en: "MC Budget (optional)",
      },
      budgetPlaceholder: {
        vi: "Ví dụ: Thoải mái trao đổi theo kịch bản",
        en: "Optional budget range",
      },
      notesLabel: {
        vi: "Mong muốn đặc biệt của Dâu Rể",
        en: "Special Requests & Story Notes",
      },
      notesPlaceholder: {
        vi: "Chia sẻ ngôn ngữ khách mời, nghi thức riêng hoặc phong cách hai bạn yêu thích...",
        en: "Share guest languages, custom rituals, music cues or wedding theme...",
      },
      submitBtn: {
        vi: "Gửi Thông Tin Đặt Lịch",
        en: "Send Wedding Inquiry",
      },
      successTitle: {
        vi: "Đã chuẩn bị sẵn nội dung đặt lịch của hai bạn!",
        en: "Your inquiry brief is ready!",
      },
      successDesc: {
        vi: "Nhấn sao chép nội dung dưới đây và gửi thẳng qua Messenger Facebook hoặc Zalo để Quỳnh Như kiểm tra lịch trống ngay cho hai bạn.",
        en: "Copy your formatted inquiry below and send it straight to Quynh Nhu on Messenger or Zalo to confirm availability.",
      },
      copyBtn: { vi: "Sao chép nội dung", en: "Copy Inquiry Text" },
      copiedBtn: { vi: "Đã sao chép!", en: "Copied!" },
      sendMessenger: { vi: "Gửi qua Messenger", en: "Send via Messenger" },
      sendFacebook: { vi: "Mở trang Facebook", en: "Open Facebook Page" },
      resetBtn: { vi: "Chỉnh sửa lại thông tin", en: "Edit Details" },
    },
  },
  footer: {
    tagline: {
      vi: "Chạm vào cảm xúc, Kết nối đa nền văn hóa.",
      en: "Touching hearts, Bridging cultures together.",
    },
    policyLink: {
      vi: "Quy trình Đặt lịch & Chính sách Làm việc",
      en: "Booking Process & Working Policy",
    },
    credit: {
      vi: "MC Song Ngữ Quỳnh Như. Thiết kế tôn vinh những khoảnh khắc trọn vẹn.",
      en: "Bilingual MC Quynh Nhu. Crafted for unforgettable wedding celebrations.",
    },
  },
};

// Move IMG_0673 portrait out of corporate logo folder into Editorial Portraits so all 157 assets shine in their true context
const PORTRAIT_FROM_PARTNERS_ID = "12-img-0673";
const DUPLICATE_EDITORIAL_IDS = new Set([
  "1794234303947-2128965195230597562-4290309952219313851-d9484664e24c00834a6de0ea244ac1db",
  "3",
]);
const portraitFromPartners = manifest.partners.find(
  (p) => p.id === PORTRAIT_FROM_PARTNERS_ID
);

export const EDITORIAL_PORTRAITS: ManifestPhoto[] = [
  ...manifest.editorialPortraits.filter(
    (p) => !DUPLICATE_EDITORIAL_IDS.has(p.id)
  ),
  ...(portraitFromPartners
    ? [
        {
          id: "editorial-img-0673",
          driveId: portraitFromPartners.driveId,
          originalName: portraitFromPartners.originalName,
          title: "Chân dung MC Quỳnh Như",
          src: portraitFromPartners.src,
          width: portraitFromPartners.width,
          height: portraitFromPartners.height,
        },
      ]
    : []),
  {
    id: "brand-hinh-1-1",
    driveId: "1hU4hW1kW_R_tTDGqhdorSMnKLpPqjya-",
    originalName: "HÌNH 1_1.png",
    title: "Quỳnh Như Bilingual Wedding Host",
    src: BRAND_ASSETS.aboutSquareCover,
    width: 2000,
    height: 2000,
  },
];

export const PARTNER_LOGOS: CuratedPartner[] = [
  { id: "heineken", name: "Heineken", src: "/images/partners-hq/heineken.svg", width: 512, height: 123 },
  { id: "aeon", name: "AEON", src: "/images/partners-hq/aeon.svg", width: 512, height: 180 },
  { id: "asahi", name: "Asahi", src: "/images/partners-hq/asahi.svg", width: 512, height: 200 },
  { id: "asics", name: "ASICS", src: "/images/partners-hq/asics.svg", width: 512, height: 180 },
  { id: "aia", name: "AIA Vitality", src: "/images/partners-hq/aia.svg", width: 320, height: 120 },
  { id: "bosch", name: "Bosch", src: "/images/partners-hq/bosch.svg", width: 512, height: 140 },
  { id: "corteva", name: "Corteva Agriscience", src: "/images/partners-hq/corteva.svg", width: 512, height: 120 },
  { id: "dyson", name: "Dyson", src: "/images/partners-hq/dyson.svg", width: 512, height: 195 },
  { id: "home-credit", name: "Home Credit", src: "/images/partners-hq/home-credit.svg", width: 512, height: 180 },
  { id: "vinfast", name: "VinFast", src: "/images/partners-hq/vinfast.svg", width: 512, height: 115 },
  { id: "drcom", name: "drcom", src: "/images/partners-hq/drcom.svg", width: 320, height: 180 },
  { id: "kkv", name: "KKV", src: "/images/partners-hq/kkv.png", width: 512, height: 204 },
  { id: "lg", name: "LG Electronics", src: "/images/partners-hq/lg.svg", width: 512, height: 235 },
  { id: "toyota", name: "Toyota", src: "/images/partners-hq/toyota.svg", width: 512, height: 370 },
  { id: "made-with-care-nz", name: "Made With Care New Zealand", src: "/images/partners-hq/made-with-care-nz.png", width: 697, height: 607 },
  { id: "mitsubishi", name: "Mitsubishi Electric", src: "/images/partners-hq/mitsubishi-electric.svg", width: 512, height: 156 },
  { id: "philips", name: "Philips", src: "/images/partners-hq/philips.svg", width: 512, height: 95 },
  { id: "skoda", name: "Skoda", src: "/images/partners-hq/skoda.svg", width: 512, height: 288 },
  { id: "vietcombank", name: "Vietcombank", src: "/images/partners-hq/vietcombank.svg", width: 512, height: 174 },
  { id: "yadea", name: "Yadea", src: "/images/partners-hq/yadea.svg", width: 512, height: 512 },
];

const ALBUM_META: Record<
  string,
  { title: LocalizedText; categoryLabel: LocalizedText }
> = {
  "su-kien-cuoi-white-palace": {
    title: {
      vi: "Khánh Hồng & Kim Ngân (White Palace)",
      en: "Khanh Hong & Kim Ngan (White Palace)",
    },
    categoryLabel: {
      vi: "Vows & Ballroom Sensation of I Do",
      en: "Vows & Ballroom Sensation of I Do",
    },
  },
  "aidan-nam-phuong": {
    title: { vi: "Aidan & Nam Phương", en: "Aidan & Nam Phuong" },
    categoryLabel: { vi: "Ballroom & After Party", en: "Ballroom & After Party" },
  },
  "tony-minh-hien": {
    title: { vi: "Tony & Minh Hiền", en: "Tony & Minh Hien" },
    categoryLabel: { vi: "Tiệc Cưới Song Ngữ", en: "Bilingual Reception" },
  },
  "manni-duyen-ngoc": {
    title: { vi: "Manni & Duyên Ngọc", en: "Manni & Duyen Ngoc" },
    categoryLabel: { vi: "Tiệc Cưới Thân Mật", en: "Intimate Wedding" },
  },
  "mathias-yen-phuong": {
    title: { vi: "Mathias & Yến Phượng", en: "Mathias & Yen Phuong" },
    categoryLabel: { vi: "Vows & Tiệc Ngoài Trời", en: "Garden Vows Wedding" },
  },
  "tu-hy-hoang-phuc": {
    title: { vi: "Từ Hy & Hoàng Phúc", en: "Tu Hy & Hoang Phuc" },
    categoryLabel: { vi: "Lễ Cưới Truyền Thống", en: "Wedding Celebration" },
  },
  "thuy-duong-thai-thinh": {
    title: { vi: "Thuỳ Dương & Thái Thịnh", en: "Thuy Duong & Thai Thinh" },
    categoryLabel: { vi: "Khoảnh Khắc Tiệc Cưới", en: "Wedding Highlights" },
  },
  "aishen-huyen-tram": {
    title: { vi: "Aishen & Huyền Trâm", en: "Aishen & Huyen Tram" },
    categoryLabel: { vi: "Lễ Vu Quy & Gia Tiên", en: "Bilingual Tea Ceremony" },
  },
  "ozzy-thuy-hang": {
    title: { vi: "Ozzy & Thuý Hằng", en: "Ozzy & Thuy Hang" },
    categoryLabel: { vi: "Lễ Đính Hôn Song Ngữ", en: "Bilingual Engagement Ceremony" },
  },
  "askan-hoai-thuong": {
    title: { vi: "Askan & Hoài Thương", en: "Askan & Hoai Thuong" },
    categoryLabel: { vi: "Lễ Đính Hôn & Gia Tiên", en: "Engagement & Tea Ceremony" },
  },
};

const ALBUM_ORDER = [
  "su-kien-cuoi-white-palace",
  "aidan-nam-phuong",
  "tony-minh-hien",
  "manni-duyen-ngoc",
  "mathias-yen-phuong",
  "aishen-huyen-tram",
  "ozzy-thuy-hang",
  "askan-hoai-thuong",
  "tu-hy-hoang-phuc",
  "thuy-duong-thai-thinh",
];

export const CURATED_ALBUMS: CuratedAlbum[] = ALBUM_ORDER.reduce<CuratedAlbum[]>(
  (acc, slug) => {
    const found = manifest.albums.find((a) => a.slug === slug);
    if (!found) return acc;
    const meta = ALBUM_META[slug] ?? {
      title: { vi: found.title, en: found.title },
      categoryLabel: { vi: "Tiệc Cưới", en: "Wedding" },
    };
    acc.push({
      slug: found.slug,
      title: meta.title,
      categoryLabel: meta.categoryLabel,
      photos: found.photos.map((p, idx) => ({
        ...p,
        title: `${meta.title.vi} (${idx + 1})`,
      })),
    });
    return acc;
  },
  []
);

const findAlbumPhotoAsset = (
  albumSlug: string,
  prefix: string
): { src: string; width: number; height: number } => {
  const album = manifest.albums.find((a) => a.slug === albumSlug);
  const match =
    album?.photos.find((p) => p.id.startsWith(`${albumSlug}-${prefix}`)) ??
    album?.photos[0];
  return match
    ? { src: match.src, width: match.width, height: match.height }
    : { src: "", width: 1200, height: 800 };
};

export interface WeddingService {
  id: string;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  photos: { src: string; width: number; height: number; alt: LocalizedText }[];
  theme: "beige" | "sageCream" | "forest";
}

export const WEDDING_SERVICES: WeddingService[] = [
  {
    id: "ballroom",
    number: "01",
    title: {
      vi: "Tiệc cưới truyền thống & Ballroom sang trọng",
      en: "Ballroom & Luxury Wedding",
    },
    subtitle: {
      vi: "Lễ đường trang trọng và giàu cảm xúc",
      en: "Elegant Grand Reception Hosting",
    },
    description: {
      vi: "Buổi lễ được Như dẫn dắt theo phong cách cá nhân hóa, kể câu chuyện tình yêu của hai bạn bằng lối dẫn nhẹ nhàng, tinh tế và sang trọng, kết nối mượt mà giữa nghi thức truyền thống và sự trang nghiêm của khán phòng tiệc lớn.",
      en: "Bringing your unique love story to life through a gentle, poised and refined narrative. Every ceremonial cue transitions seamlessly across Vietnamese and English in grand ballroom settings.",
    },
    theme: "beige",
    photos: [
      {
        ...findAlbumPhotoAsset("su-kien-cuoi-white-palace", "01-ballroom-1"),
        alt: {
          vi: "Khánh Hồng & Kim Ngân tại White Palace",
          en: "Luxury ballroom wedding at White Palace",
        },
      },
      {
        ...findAlbumPhotoAsset("su-kien-cuoi-white-palace", "02-ballroom-2"),
        alt: {
          vi: "Khoảnh khắc nghi thức lễ đường sang trọng",
          en: "Grand ballroom ceremonial stage",
        },
      },
      {
        ...findAlbumPhotoAsset("aidan-nam-phuong", "05-ballroom-1"),
        alt: {
          vi: "Tiệc cưới ballroom Aidan & Nam Phương",
          en: "Aidan and Nam Phuong luxury wedding",
        },
      },
      {
        ...findAlbumPhotoAsset("aidan-nam-phuong", "06-ballroom-2"),
        alt: {
          vi: "MC Quỳnh Như dẫn dắt tiệc tối song ngữ",
          en: "Bilingual luxury reception hosting",
        },
      },
    ],
  },
  {
    id: "intimate",
    number: "02",
    title: {
      vi: "Tiệc cưới thân mật & Du lịch",
      en: "Intimate & Destination Wedding",
    },
    subtitle: {
      vi: "Không gian Lễ Vows riêng tư và sâu lắng",
      en: "Heartfelt Vows & Destination Celebrations",
    },
    description: {
      vi: "Trong không gian ấm cúng của Lễ Vows và Intimate Wedding, Quỳnh Như giữ trọn nhịp cảm xúc, trân trọng từng giọt nước mắt hạnh phúc và từng lời thề nguyện thiêng liêng giữa thiên nhiên cùng những người thân thương nhất.",
      en: "For Intimate Weddings and Vow Ceremonies, I serve as your heartfelt storyteller, holding the emotional rhythm and treasuring every sacred promise shared beneath open skies.",
    },
    theme: "sageCream",
    photos: [
      {
        ...findAlbumPhotoAsset("mathias-yen-phuong", "01-1"),
        alt: {
          vi: "Lễ Vows thân mật của Mathias & Yến Phượng",
          en: "Mathias and Yen Phuong intimate vows",
        },
      },
      {
        ...findAlbumPhotoAsset("mathias-yen-phuong", "02-2"),
        alt: {
          vi: "Tiệc cưới ngoài trời đầy cảm xúc",
          en: "Outdoor destination wedding celebration",
        },
      },
      {
        ...findAlbumPhotoAsset("manni-duyen-ngoc", "01-1"),
        alt: {
          vi: "Lễ Vows Manni & Duyên Ngọc",
          en: "Manni and Duyen Ngoc intimate ceremony",
        },
      },
      {
        ...findAlbumPhotoAsset("manni-duyen-ngoc", "08-2"),
        alt: {
          vi: "Không gian sân vườn ấm áp",
          en: "Garden ceremony hosting moment",
        },
      },
      {
        ...findAlbumPhotoAsset("manni-duyen-ngoc", "09-3"),
        alt: {
          vi: "Chân dung MC Quỳnh Như tại Lễ Vows",
          en: "MC Quynh Nhu during garden vows",
        },
      },
    ],
  },
  {
    id: "gameshow",
    number: "03",
    title: {
      vi: "Gameshow & After Party",
      en: "Gameshow & After Party",
    },
    subtitle: {
      vi: "Bùng nổ tiếng cười và gắn kết khách mời",
      en: "High Energy Games & Unforgettable After Parties",
    },
    description: {
      vi: "Sẵn sàng nhập cuộc Gameshow và khuấy động After Party chưa cả nhà ơi? Từ những trò chơi tương tác duyên dáng giữa bạn bè hai nước đến màn tung hoa cưới rộn rã tiếng cười, Như luôn giữ bầu không khí sôi nổi mà vẫn tinh tế.",
      en: "Are you ready to rock the after party? From bespoke bilingual couple trivia and energetic crowd challenges to joyful bouquet tosses, every guest stays part of the fun.",
    },
    theme: "forest",
    photos: [
      {
        ...findAlbumPhotoAsset("su-kien-cuoi-white-palace", "03-gs-1"),
        alt: {
          vi: "Gameshow tương tác tại White Palace",
          en: "Interactive wedding gameshow stage",
        },
      },
      {
        ...findAlbumPhotoAsset("su-kien-cuoi-white-palace", "04-gs-2"),
        alt: {
          vi: "Khách mời hào hứng tham gia trò chơi",
          en: "Wedding guests enjoying gameshow",
        },
      },
      {
        ...findAlbumPhotoAsset("su-kien-cuoi-white-palace", "05-gs-3"),
        alt: {
          vi: "Không khí tung hoa cưới bùng nổ",
          en: "High energy bouquet toss and party",
        },
      },
      {
        ...findAlbumPhotoAsset("aidan-nam-phuong", "07-gs"),
        alt: {
          vi: "Phần giao lưu vui nhộn tiệc Aidan & Nam Phương",
          en: "Aidan and Nam Phuong gameshow moment",
        },
      },
    ],
  },
  {
    id: "giatien",
    number: "04",
    title: {
      vi: "Lễ Gia Tiên truyền thống",
      en: "Vietnamese Traditional Ceremony",
    },
    subtitle: {
      vi: "Điều phối nghi thức trang trọng, trọn vẹn hai họ",
      en: "Bilingual Engagement & Tea Ceremony Guidance",
    },
    description: {
      vi: "Như điều phối và hướng dẫn tỉ mỉ từng nghi thức truyền thống, giải thích ý nghĩa tráp lễ, dâng trà và trao sính lễ bằng cả tiếng Việt lẫn tiếng Anh, đảm bảo buổi lễ của hai bên gia đình diễn ra ấm áp, chuẩn mực phong tục Việt.",
      en: "Guiding traditional engagement and tea ceremonies with thoughtful bilingual English and Vietnamese interpretation, helping both families honor Vietnamese wedding customs with ease.",
    },
    theme: "beige",
    photos: [
      {
        ...findAlbumPhotoAsset("aishen-huyen-tram", "01-1"),
        alt: {
          vi: "Lễ Gia Tiên song ngữ Aishen & Huyền Trâm",
          en: "Aishen and Huyen Tram bilingual tea ceremony",
        },
      },
      {
        ...findAlbumPhotoAsset("aishen-huyen-tram", "02-2"),
        alt: {
          vi: "Cặp đôi trong trang phục truyền thống",
          en: "Traditional Vietnamese ao dai ceremony",
        },
      },
      {
        ...findAlbumPhotoAsset("aishen-huyen-tram", "03-3"),
        alt: {
          vi: "MC Quỳnh Như trong tà áo dài dẫn lễ",
          en: "MC Quynh Nhu hosting traditional ceremony",
        },
      },
      {
        ...findAlbumPhotoAsset("ozzy-thuy-hang", "01-1"),
        alt: {
          vi: "Lễ đính hôn song ngữ Ozzy & Thuý Hằng",
          en: "Ozzy and Thuy Hang bilingual engagement",
        },
      },
    ],
  },
];

const VIDEO_META: Record<
  string,
  { title: LocalizedText; category: CuratedVideo["category"] }
> = {
  "185y0wS5xvG-Ud7W21AYif9vqkNMUHDzU": {
    title: {
      vi: "Lễ Vows hoàn toàn bằng tiếng Anh",
      en: "Full English Vows Ceremony",
    },
    category: "vows",
  },
  "1Iqfcbi6sojLfqf46a7sa0MZJYDIQvKHC": {
    title: {
      vi: "Điều phối Lễ Gia Tiên song ngữ (Phần 1)",
      en: "Bilingual Tea Ceremony Hosting (Part 1)",
    },
    category: "gia_tien",
  },
  "1lxf1F3GWYhFdsnrFWnimjco4FwjFq3E9": {
    title: {
      vi: "Sự kiện cưới Sensation of I Do",
      en: "Sensation of I Do Wedding Event",
    },
    category: "vows",
  },
  "1Cg7NhBWGuZxJa8SdvU04YYdR88nAoZGR": {
    title: {
      vi: "Recap sự kiện cưới White Palace",
      en: "White Palace Wedding Recap",
    },
    category: "reception",
  },
  "1gCciEOidGPDefWG4Bm8kB079IUt_DvGB": {
    title: {
      vi: "Nghi thức Lễ và Tiệc Tối",
      en: "Ceremony & Evening Reception",
    },
    category: "reception",
  },
  "1CCRy283s-0GjwRvUfLzEgPXp5a0FUoNb": {
    title: {
      vi: "Trò chơi Ai cúi thấp hơn chứng tỏ yêu nhiều hơn",
      en: "Interactive Couple & Guest Challenge",
    },
    category: "gameshow",
  },
  "1dhzOYF3CFk-z-cnkInANwkmeLSoT0rZl": {
    title: {
      vi: "Lời chào mừng khai tiệc song ngữ",
      en: "Bilingual Reception Welcome",
    },
    category: "reception",
  },
  "1e3pSxKX2uSkLAk1gYylhYiTw_n41fCkL": {
    title: {
      vi: "Kể chuyện Love Story Tony & Minh Hiền",
      en: "Love Story Narrative: Tony & Minh Hien",
    },
    category: "reception",
  },
  "1LU17cmZ9D-CUky_KAQAirfxxOpUW0dLm": {
    title: {
      vi: "Tiệc cưới thân mật Mathias & Yến Phượng",
      en: "Intimate Wedding: Mathias & Yen Phuong",
    },
    category: "vows",
  },
  "1awUPyw7fuWZxb9H7bsfhtXVWz8cY2xMa": {
    title: {
      vi: "Lễ Vu Quy trang trọng tại tư gia",
      en: "Traditional Vu Quy Tea Ceremony",
    },
    category: "gia_tien",
  },
  "1WTtUjCEv4k6A6CfMaCjaoEX0kY_bSvpm": {
    title: {
      vi: "Khoảnh khắc tung hoa cưới siêu vui",
      en: "Energetic Bouquet Toss Moment",
    },
    category: "gameshow",
  },
  "18JKCJABW_8Sw_hWp5Via_IpDgpx60I0c": {
    title: {
      vi: "Lễ Gia Tiên song ngữ (Phần 2)",
      en: "Bilingual Tea Ceremony Hosting (Part 2)",
    },
    category: "gia_tien",
  },
  "1U-Nwt5wx1Mv8solkpD09-8zveTS5q2ul": {
    title: {
      vi: "Gameshow Âm nhạc khuấy động tiệc cưới",
      en: "Wedding Music Gameshow",
    },
    category: "gameshow",
  },
  "1l2jJNzrkE_jBaYPduNaN_AD8e-saQzny": {
    title: {
      vi: "Minigame Fan cứng Cô Dâu Chú Rể",
      en: "Bride & Groom Trivia Game",
    },
    category: "gameshow",
  },
  "1xsPcDsUVUenA2DPjCtyBfbvedNm11VlI": {
    title: {
      vi: "Dẫn Lễ Gia Tiên hoàn toàn bằng tiếng Anh",
      en: "Tea Ceremony Hosted in English",
    },
    category: "gia_tien",
  },
  "1HQpDU7M4BhUfssbG4aQgmG_o6kfSiF8R": {
    title: {
      vi: "Dẫn Lễ Gia Tiên truyền thống tiếng Việt",
      en: "Traditional Vietnamese Tea Ceremony",
    },
    category: "gia_tien",
  },
  "1MQBcyChOyYbRF30PMTEJfFxdqqAoryo0": {
    title: {
      vi: "Kỷ niệm ngày cưới Ba Mẹ đầy xúc động",
      en: "Heartfelt Parents Wedding Anniversary",
    },
    category: "vows",
  },
  "1Oia-5GWcHI2XBRSs3IPdDx1_tg-7BgEu": {
    title: {
      vi: "Nghi thức Lễ cưới truyền thống song ngữ",
      en: "Bilingual Traditional Wedding Ceremony",
    },
    category: "reception",
  },
  "1lkKCX9dwoQfccQxzY-F11D74yP7S5Vwa": {
    title: {
      vi: "Nghi lễ trao lời thề nguyện Vows tiếng Anh",
      en: "English Wedding Vows Exchange",
    },
    category: "vows",
  },
  "1jlwfo9Ybt7pbqhCYImiK3Mo-3GwS3tg7": {
    title: {
      vi: "Khoảnh khắc tiệc cưới Duy Quỳnh & Mitchell",
      en: "Wedding Film: Duy Quynh & Mitchell",
    },
    category: "reception",
  },
};

export const ALL_VIDEOS: CuratedVideo[] = (
  manifest.videos as ManifestVideo[]
).map((v) => {
  const meta = VIDEO_META[v.driveId] ?? {
    title: { vi: v.title, en: v.title },
    category: "reception" as const,
  };
  return {
    ...v,
    videoSrc: v.videoSrc ?? `/api/video/${v.id}`,
    localizedTitle: meta.title,
    category: meta.category,
  };
});

const FEEDBACK_META: Record<
  string,
  {
    coupleName: LocalizedText;
    ceremonyContext: LocalizedText;
    quote: LocalizedText;
  }
> = {
  "01-cd-duy-quynh": {
    coupleName: { vi: "Cô dâu Duy Quỳnh & Mitchell", en: "Bride Duy Quynh & Mitchell" },
    ceremonyContext: { vi: "Tiệc cưới Song ngữ", en: "Bilingual Wedding Reception" },
    quote: {
      vi: "Hứa sẽ giới thiệu Như cho bạn bè đồng nghiệp, cô MC dẫn duyên, dẫn game xử lý tình huống dễ thương, đồng nghiệp khen Như quá trời luôn.",
      en: "Our colleagues kept complimenting Quynh Nhu non stop for her charm, warm energy, and effortless handling of every party game.",
    },
  },
  "02-cd-quynh-chi": {
    coupleName: { vi: "Cô dâu Quỳnh Chi & Jochel Ryan", en: "Bride Quynh Chi & Jochel Ryan" },
    ceremonyContext: { vi: "Lễ Dạm Ngõ", en: "Traditional Betrothal Ceremony" },
    quote: {
      vi: "Cảm ơn bé MC nhiệt tình Trương Bảo Quỳnh Như đã hết lòng hỗ trợ chị và gia đình trong ngày trọng đại.",
      en: "Deeply grateful to our dedicated MC Quynh Nhu for lovingly supporting both me and my family throughout the ceremony.",
    },
  },
  "03-cd-thanh-mai": {
    coupleName: { vi: "Cô dâu Thanh Mai & Công Tiến", en: "Bride Thanh Mai & Cong Tien" },
    ceremonyContext: { vi: "Lễ Đính Hôn", en: "Engagement Ceremony" },
    quote: {
      vi: "Hôm qua mẹ chồng em khen MC duyên, hiểu ý người lớn trong nhà. Bạn bè chuẩn bị cưới là em giới thiệu chị Như liền.",
      en: "Even my mother in law praised how gracious and attentive Quynh Nhu was with our elders. I recommend her to every engaged friend.",
    },
  },
  "04-cd-thuy-hang": {
    coupleName: { vi: "Cô dâu Thúy Hằng & Ozzy", en: "Bride Thuy Hang & Ozzy" },
    ceremonyContext: { vi: "Tiệc cưới Song ngữ", en: "Bilingual Wedding Celebration" },
    quote: {
      vi: "Hôm nay rất là vui luôn ạ, tưởng không vui mà quá vui, bây giờ em có thể nghỉ ngơi thư giãn nhẹ nhàng sau buổi tiệc trọn vẹn.",
      en: "Today was beyond joyful. Everything went so smoothly that I could finally exhale and cherish every memory.",
    },
  },
  "05-cd-trinh-nguyen": {
    coupleName: { vi: "Cô dâu Trinh Nguyễn", en: "Bride Trinh Nguyen" },
    ceremonyContext: { vi: "Lễ & Tiệc Tối", en: "Ceremony & Evening Party" },
    quote: {
      vi: "Cảm ơn em nhiều nhiều, ai cũng khen MC duyên dáng và khuấy động tiệc thật vui.",
      en: "Thank you so much. Everyone raved about how graceful you were on stage and how lively the evening felt.",
    },
  },
  "06-chu-re-ozzy": {
    coupleName: { vi: "Chú rể Ozzy (Úc) & Thuý Hằng", en: "Groom Ozzy (Australia) & Thuy Hang" },
    ceremonyContext: { vi: "Video Cảm nhận Lễ Gia Tiên", en: "Tea Ceremony Video Reflection" },
    quote: {
      vi: "Chú rể đến từ Úc chia sẻ cảm nhận chân thành khi được MC Quỳnh Như kết nối trọn vẹn nghi thức Gia Tiên song ngữ cho hai bên gia đình.",
      en: "Hear directly from our Australian groom Ozzy on how Quynh Nhu bridged both families during the bilingual Vietnamese Tea Ceremony.",
    },
  },
  "07-feedback-cd": {
    coupleName: { vi: "Dâu Rể & Người Thân Sau Tiệc", en: "Couples & Families After the Reception" },
    ceremonyContext: { vi: "Video Phỏng Vấn Trực Tiếp", en: "Live Post Wedding Video Testimonial" },
    quote: {
      vi: "Những lời chúc và nụ cười rạng rỡ từ cô dâu, chú rể cùng người thân ngay sau khoảnh khắc khép lại bữa tiệc.",
      en: "Genuine smiles and spontaneous reflections from the bride, groom, and family guests right after the wedding reception.",
    },
  },
};

export const ALL_FEEDBACKS: CuratedFeedback[] = (
  manifest.feedbacks as ManifestFeedback[]
).map((fb) => {
  const meta = FEEDBACK_META[fb.id] ?? {
    coupleName: { vi: fb.title, en: fb.title },
    ceremonyContext: { vi: "Phản hồi Dâu Rể", en: "Couple Testimonial" },
    quote: { vi: "", en: "" },
  };
  return {
    ...fb,
    videoSrc: fb.isVideo ? (fb.videoSrc ?? `/api/video/${fb.id}`) : null,
    ...meta,
  };
});
