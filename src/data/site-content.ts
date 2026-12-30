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
  tiktokId?: string;
  tiktokUrl?: string;
}

export interface CuratedFeedback extends ManifestFeedback {
  coupleName: LocalizedText;
  ceremonyContext: LocalizedText;
  quote: LocalizedText;
  videoSrc: string | null;
  tiktokId?: string;
  tiktokUrl?: string;
}

export interface CuratedAlbum {
  slug: string;
  title: LocalizedText;
  categoryLabel: LocalizedText;
  photos: ManifestPhoto[];
}

export const SOCIAL_LINKS = {
  tiktok: "https://www.tiktok.com/@nhuweddinghost",
  messenger: "https://m.me/mcquynhnhu2708",
  zalo: "https://zalo.me/0932627326",
};

export const SOCIAL_ICONS = {
  messenger: "/images/social/messenger.png",
  zalo: "/images/social/zalo.svg",
  tiktok: "/images/social/tiktok.svg",
};

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  src: string;
}

// Played in order, then loops back to the first track
export const MUSIC_PLAYLIST: MusicTrack[] = [
  { id: "its-you", title: "It's You", artist: "Sezairi", src: "/api/audio/its-you" },
  { id: "perfect", title: "Perfect", artist: "Ed Sheeran", src: "/api/audio/perfect" },
];

export function toMarqueeThumbSrc(src: string): string {
  if (src.startsWith("/images/albums/") || src.startsWith("/images/editorial/")) {
    return src.replace(/^\/images\//, "/images/marquee-thumbs/");
  }
  return src;
}

export function getPhotoObjectPosition(idOrSrc: string): string | undefined {
  if (
    idOrSrc === "ozzy-thuy-hang-01-1" ||
    idOrSrc.includes("/ozzy-thuy-hang/01-1.webp")
  ) {
    return "86% 20%";
  }
  if (
    idOrSrc === "ozzy-thuy-hang-05-img-5759" ||
    idOrSrc.includes("/ozzy-thuy-hang/05-img-5759.webp")
  ) {
    return "76% 20%";
  }
  if (
    idOrSrc === "ozzy-thuy-hang-04-img-5758" ||
    idOrSrc.includes("/ozzy-thuy-hang/04-img-5758.webp")
  ) {
    return "80% 25%";
  }
  return undefined;
}

export const BRAND_ASSETS = {
  coverHero:
    manifest.brandAssets.find((b) => b.id === "cover-opt2")?.src ??
    "/images/brand/cover-opt2.webp",
  aboutSquareCover:
    manifest.brandAssets.find((b) => b.id === "hinh-1-1")?.src ??
    "/images/brand/hinh-1-1.webp",
  ogPreview: "/images/brand/og-preview-2939.jpg",
  logoColor:
    manifest.brandAssets.find((b) => b.id === "logo-mau")?.src ??
    "/images/brand/logo-mau.webp",
  logoWhite:
    manifest.brandAssets.find((b) => b.id === "logo-trang")?.src ??
    "/images/brand/logo-trang.webp",
  logoDark:
    manifest.brandAssets.find((b) => b.id === "logo-den")?.src ??
    "/images/brand/logo-den.webp",
};

export const AWARD_ASSET = manifest.awardFeature;

export const SITE_COPY = {
  nav: {
    about: { vi: "Về Như", en: "About" },
    services: { vi: "Dịch Vụ", en: "Services" },
    gallery: { vi: "Khoảnh Khắc", en: "Gallery" },
    videos: { vi: "Video Dẫn", en: "Showreel" },
    feedback: { vi: "Cảm Nhận Khách Hàng", en: "Feedback" },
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
      vi: "Chạm vào cảm xúc\nKết nối đa nền văn hóa",
      en: "Touching hearts\nBridging cultures together",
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
      en: "Welcome, soon-to-be newlyweds! I'm Daisy (Quynh Nhu).",
    },
    lead: {
      vi: "Mình tin rằng mỗi chuyện tình đều mang một dấu ấn độc bản và nhiều kỷ niệm đáng nhớ. Khi đồng hành cùng hai bạn trong ngày trọng đại, Như sẽ:",
      en: "Because every love story is truly unique, here is how I bring your wedding vision to life:",
    },
    pillars: [
      {
        title: {
          vi: "Chạm đến cảm xúc qua Love Story độc bản",
          en: "Personalize Your Love Story",
        },
        body: {
          vi: "Dẫn dắt câu chuyện tình yêu bằng lối kể nhẹ nhàng, tinh tế và giàu cảm xúc.",
          en: "Crafting your genuine moments into an intimate narrative, told with warmth and sincerity.",
        },
      },
      {
        title: {
          vi: "Kết nối đa nền văn hóa",
          en: "Bridge Cultures & Hearts",
        },
        body: {
          vi: "Chuyển ngữ Anh và Việt mượt mà, kéo gần khoảng cách giữa hai bên gia đình và bạn bè quốc tế.",
          en: "Seamless English and Vietnamese transitions so every guest feels included and deeply connected.",
        },
      },
      {
        title: {
          vi: "Tư vấn nội dung & timeline",
          en: "Curate Your Flow & Concepts",
        },
        body: {
          vi: "Cùng hai bạn xây dựng timeline hợp lý, tinh chỉnh nghi thức lễ và thiết kế minigame đúng tinh thần bữa tiệc.",
          en: "Partnering with you to shape the timeline, refine ceremony rituals, and design games tailored to your vibe.",
        },
      },
    ],
  },
  award: {
    eyebrow: { vi: "Dấu Ấn Nghề Nghiệp", en: "Professional Recognition" },
    heading: {
      vi: "Á Quân Vietnam Wedding Host 2026",
      en: "1st Runner Up Vietnam Wedding Host 2026",
    },
    description: {
      vi: "Cột mốc Á quân Vietnam Wedding Host 2026 (Maison VH) là động lực để Quỳnh Như tiếp tục giữ vững sự chỉn chu và lan tỏa nguồn năng lượng, chân thành trong ngày hạnh phúc.",
      en: "The 1st Runner Up milestone at Vietnam Wedding Host 2026 (Maison VH) motivates Quynh Nhu to keep upholding meticulous care and sharing warm energy and sincerity on every couple's happiest day.",
    },
  },
  servicesSection: {
    eyebrow: { vi: "Dịch Vụ Đồng Hành", en: "Wedding Hosting Services" },
    heading: {
      vi: "Đa dạng không gian cưới, một tâm thế chỉn chu",
      en: "Four Distinct Wedding Atmospheres, One Dedicated Host",
    },
  },
  gallerySection: {
    eyebrow: { vi: "Khoảnh Khắc", en: "Moments" },
    heading: {
      vi: "Khoảnh khắc trọn vẹn cùng Dâu Rể",
      en: "Moments Shared With My Couples",
    },
    subtitle: {
      vi: "Những nụ cười, giọt nước mắt hạnh phúc và niềm vui sẻ chia tại lễ đường, tiệc ngoài trời và lễ gia tiên.",
      en: "Smiles, happy tears and shared joy from vows, garden parties and tea ceremonies.",
    },
  },
  videoSection: {
    eyebrow: { vi: "Video Thực Tế", en: "Live Hosting Reels" },
    heading: {
      vi: "Lắng nghe nhịp dẫn và năng lượng trên sân khấu",
      en: "Experience the Voice, Pacing & Stage Presence",
    },
    subtitle: {
      vi: "Những thước phim thực tế: Từ sự trang trọng của Lễ Gia Tiên, cảm xúc tại Lễ Vows đến không gian sang trọng của tiệc Ballroom và Gameshow kết nối khách mời.",
      en: "Hosting Reels: From the solemnity of Traditional Ceremonies and heartfelt Vows to elegant Ballroom receptions and interactive Gameshows that bring guests together.",
    },
    tabs: [
      { id: "vows", label: { vi: "Lễ Vows", en: "Vows Ceremony" } },
      { id: "reception", label: { vi: "Tiệc cưới & Ballroom", en: "Wedding & Ballroom" } },
      { id: "gameshow", label: { vi: "Games - After Party", en: "Games & After Party" } },
      { id: "gia_tien", label: { vi: "Lễ Gia Tiên", en: "Tea Ceremony" } },
    ],
  },
  feedbackSection: {
    eyebrow: { vi: "Feedback & Lời Cảm Ơn", en: "Feedback & Thank You Notes" },
    heading: {
      vi: "Những tin nhắn chân thành",
      en: "Heartfelt messages",
    },
    headingAccent: {
      vi: "Dâu Rể gửi lại.",
      en: "from my couples.",
    },
    watchVideo: { vi: "Phát video", en: "Play video" },
    prevSlide: { vi: "Ảnh trước", en: "Previous" },
    nextSlide: { vi: "Ảnh tiếp theo", en: "Next" },
    zoomCard: { vi: "Phóng lớn tin nhắn", en: "View Full Message" },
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
      weddingDateLabel: { vi: "Ngày tổ chức", en: "Wedding Date" },
      weddingTimeLabel: { vi: "Giờ dự kiến", en: "Estimated Time" },
      venueLabel: { vi: "Địa điểm dự kiến", en: "Wedding Venue" },
      venuePlaceholder: {
        vi: "Ví dụ: White Palace, TP.HCM",
        en: "Example: White Palace, HCMC",
      },
      pastDateError: {
        vi: "Vui lòng chọn ngày từ hôm nay trở về sau.",
        en: "Please choose today or a future date.",
      },
      guestsLabel: { vi: "Số lượng khách dự kiến", en: "Estimated Guests" },
      guestsPlaceholder: { vi: "Ví dụ: 250 khách", en: "Example: 250 guests" },
      budgetLabel: {
        vi: "Ngân sách dự chi (không bắt buộc)",
        en: "MC Budget (optional)",
      },
      budgetPlaceholder: {
        vi: "",
        en: "",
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
        vi: "Nhấn sao chép nội dung dưới đây và gửi thẳng qua Messenger hoặc Zalo để Quỳnh Như kiểm tra lịch trống ngay cho hai bạn.",
        en: "Copy your formatted inquiry below and send it straight to Quynh Nhu on Messenger or Zalo to confirm availability.",
      },
      copyBtn: { vi: "Sao chép nội dung", en: "Copy Inquiry Text" },
      copiedBtn: { vi: "Đã sao chép!", en: "Copied!" },
      sendMessenger: { vi: "Gửi qua Messenger", en: "Send via Messenger" },
      sendZalo: { vi: "Gửi qua Zalo", en: "Send via Zalo" },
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
      vi: "MC Song Ngữ Quỳnh Như.",
      en: "Bilingual MC Quynh Nhu.",
    },
  },
};

const EXCLUDED_EDITORIAL_IDS = new Set([
  "1794234303947-2128965195230597562-4290309952219313851-d9484664e24c00834a6de0ea244ac1db",
  "3",
  "2",
  "img-0679",
]);

const EXCLUDED_ALBUM_PHOTO_IDS = new Set([
  "aishen-huyen-tram-10-img-6381",
  "mathias-yen-phuong-11-img-3827",
  "manni-duyen-ngoc-04-1785047269961-2361631227849581047-2361631227849581047-7fddd02948685a62f957609b6e030615",
  "aishen-huyen-tram-07-img-6378",
  "aishen-huyen-tram-09-img-6380",
  "ozzy-thuy-hang-08-img-5768",
  "askan-hoai-thuong-02-img-0337",
  "su-kien-cuoi-white-palace-06-img-2454",
  "tu-hy-hoang-phuc-04-899648853-1561424769339206-6152544827449668940-n",
  "mathias-yen-phuong-10-img-3826",
  "su-kien-cuoi-white-palace-15-img-2543",
  "mathias-yen-phuong-06-img-3820",
]);

export const NEW_GALLERY_PHOTO_IDS = [
  "kieu-ngan-dang-khoa-01-pick-1",
  "kieu-ngan-dang-khoa-02-pick-2",
  "kieu-ngan-dang-khoa-03-pick-3",
  "kieu-ngan-dang-khoa-04-pick-4",
  "billy-diem-01-pick-1",
  "raul-mai-phuong-01-img-0813",
  "raul-mai-phuong-02-img-0814",
  "raul-mai-phuong-03-img-1088",
  "raul-mai-phuong-04-img-1357",
  "raul-mai-phuong-05-img-1358",
  "raul-mai-phuong-06-img-1362",
  "raul-mai-phuong-07-img-1363",
  "raul-mai-phuong-08-img-1364",
  "manni-duyen-ngoc-17-img-0199",
  "thuy-duong-thai-thinh-05-img-3315",
  "manni-duyen-ngoc-12-img-0137",
  "manni-duyen-ngoc-13-img-0138",
  "manni-duyen-ngoc-14-img-0139",
  "manni-duyen-ngoc-16-img-0141",
  "manni-duyen-ngoc-15-img-0140",
];

export const EDITORIAL_PORTRAITS: ManifestPhoto[] =
  manifest.editorialPortraits.filter((p) => !EXCLUDED_EDITORIAL_IDS.has(p.id));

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
  "kieu-ngan-dang-khoa": {
    title: { vi: "Kiều Ngân & Đăng Khoa", en: "Kieu Ngan & Dang Khoa" },
    categoryLabel: { vi: "Tiệc Cưới Song Ngữ", en: "Bilingual Wedding" },
  },
  "billy-diem": {
    title: { vi: "Billy & Diễm", en: "Billy & Diem" },
    categoryLabel: { vi: "Tiệc Cưới Song Ngữ", en: "Bilingual Wedding" },
  },
  "raul-mai-phuong": {
    title: { vi: "Raul & Mai Phương", en: "Raul & Mai Phuong" },
    categoryLabel: { vi: "Tiệc Cưới Song Ngữ", en: "Bilingual Wedding" },
  },
  "askan-hoai-thuong": {
    title: { vi: "Askan & Hoài Thương", en: "Askan & Hoai Thuong" },
    categoryLabel: { vi: "Lễ Đính Hôn & Gia Tiên", en: "Engagement & Tea Ceremony" },
  },
};

const ALBUM_ORDER = [
  "kieu-ngan-dang-khoa",
  "billy-diem",
  "raul-mai-phuong",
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
      photos: found.photos
        .filter((p) => !EXCLUDED_ALBUM_PHOTO_IDS.has(p.id))
        .map((p, idx) => ({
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
      vi: "Buổi lễ được Như dẫn dắt theo phong cách cá nhân hóa, kể câu chuyện tình yêu của hai bạn bằng lối dẫn nhẹ nhàng, tinh tế và sang trọng, kết nối mượt mà giữa nghi thức truyền thống và hiện đại.",
      en: "Bringing your unique love story to life through a gentle, poised and refined narrative that seamlessly connects traditional and modern wedding rituals.",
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
      vi: "Không gian Lễ Vows gần gũi & thiêng liêng",
      en: "Intimate & Sacred Vow Ceremonies",
    },
    description: {
      vi: "Với Lễ Vows và tiệc cưới thân mật, Quỳnh Như chọn cách dẫn dắt vừa vặn và tinh tế, để cô dâu chú rể thoải mái tận hưởng ngày vui bên gia đình và những người bạn thân thiết.",
      en: "For vow ceremonies and intimate weddings, Quynh Nhu brings balanced, understated hosting so the couple can relax and savor every moment with family and closest friends.",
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
      vi: "Gắn kết khách mời đa văn hóa",
      en: "Connecting Multicultural Guests",
    },
    description: {
      vi: "Thiết kế minigames dành cho khách Việt và quốc tế đều dễ dàng tham gia, kết hợp lối dẫn dắt song ngữ linh hoạt, giúp mọi người thoải mái hòa mình vào cuộc vui.",
      en: "Designing interactive minigames that both Vietnamese and international guests can easily join, paired with agile bilingual hosting so everyone relaxes and celebrates together.",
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
  {
    title: LocalizedText;
    category: CuratedVideo["category"];
    tiktokId?: string;
    tiktokUrl?: string;
  }
> = {
  "185y0wS5xvG-Ud7W21AYif9vqkNMUHDzU": {
    title: {
      vi: "Khoảnh khắc Vows xúc động từ cặp đôi Hà Lan",
      en: "Heartfelt Vows Moment: Dutch Couple",
    },
    category: "vows",
    tiktokId: "7680533539384757512",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7680533539384757512",
  },
  "1Iqfcbi6sojLfqf46a7sa0MZJYDIQvKHC": {
    title: {
      vi: "Điều phối Lễ Gia Tiên song ngữ (Phần 1)",
      en: "Bilingual Tea Ceremony Hosting (Part 1)",
    },
    category: "gia_tien",
    tiktokId: "7642979789229264148",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7642979789229264148",
  },
  "1lxf1F3GWYhFdsnrFWnimjco4FwjFq3E9": {
    title: {
      vi: "Sự kiện cưới Sensation of I Do",
      en: "Sensation of I Do Wedding Event",
    },
    category: "reception",
    tiktokId: "7661774810480971029",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7661774810480971029",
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
    tiktokId: "7612094390961556756",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7612094390961556756",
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
    tiktokId: "7666741088039800071",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7666741088039800071",
  },
  "18JKCJABW_8Sw_hWp5Via_IpDgpx60I0c": {
    title: {
      vi: "Lễ Gia Tiên song ngữ (Phần 2)",
      en: "Bilingual Tea Ceremony Hosting (Part 2)",
    },
    category: "gia_tien",
    tiktokId: "7691920896369462549",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7691920896369462549",
  },
  "1U-Nwt5wx1Mv8solkpD09-8zveTS5q2ul": {
    title: {
      vi: "Gameshow Âm nhạc khuấy động tiệc cưới",
      en: "Wedding Music Gameshow",
    },
    category: "gameshow",
    tiktokId: "7712808380846378248",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7712808380846378248",
  },
  "1l2jJNzrkE_jBaYPduNaN_AD8e-saQzny": {
    title: {
      vi: "Minigame Fan cứng Cô Dâu Chú Rể",
      en: "Bride & Groom Trivia Game",
    },
    category: "gameshow",
    tiktokId: "7712048089133042952",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7712048089133042952",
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
    tiktokId: "7706222935056420097",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7706222935056420097",
  },
  "1MQBcyChOyYbRF30PMTEJfFxdqqAoryo0": {
    title: {
      vi: "Kỷ niệm ngày cưới Ba Mẹ đầy xúc động",
      en: "Heartfelt Parents Wedding Anniversary",
    },
    category: "reception",
    tiktokId: "7715133472884428040",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7715133472884428040",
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
    tiktokId: "7680534611725700359",
    tiktokUrl:
      "https://www.tiktok.com/@mc.quynhnhu99/video/7680534611725700359",
  },
  "1jlwfo9Ybt7pbqhCYImiK3Mo-3GwS3tg7": {
    title: {
      vi: "Khoảnh khắc tiệc cưới Duy Quỳnh & Mitchell",
      en: "Wedding Film: Duy Quynh & Mitchell",
    },
    category: "reception",
  },
  "tiktok-7722539329309904134": {
    title: {
      vi: "Chú rể Hungary đọc Vows giữa chiều hoàng hôn Sài Gòn",
      en: "Hungarian Groom Reading Vows at Sunset in Saigon",
    },
    category: "vows",
    tiktokId: "7722539329309904134",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7722539329309904134",
  },
  "tiktok-7722155149455625478": {
    title: {
      vi: "Kể chuyện Love Story Thịnh & Ngân",
      en: "Love Story Narrative: Thinh & Ngan",
    },
    category: "reception",
    tiktokId: "7722155149455625478",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7722155149455625478",
  },
  "tiktok-7722183333815307521": {
    title: {
      vi: "Màn Re-Entrance cực sung của cặp đôi Hungary",
      en: "High Energy Re-Entrance: Hungarian Couple",
    },
    category: "gameshow",
    tiktokId: "7722183333815307521",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7722183333815307521",
  },
  "tiktok-7719822917869014278": {
    title: {
      vi: "Gameshow Kahoot trong tiệc cưới",
      en: "Interactive Kahoot Wedding Gameshow",
    },
    category: "gameshow",
    tiktokId: "7719822917869014278",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7719822917869014278",
  },
  "tiktok-7705363052165696776": {
    title: {
      vi: "After Party bùng nổ cùng DJ",
      en: "High Energy DJ After Party",
    },
    category: "gameshow",
    tiktokId: "7705363052165696776",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7705363052165696776",
  },
  "tiktok-7720805400064445702": {
    title: {
      vi: "MC Gia Tiên sẽ làm gì trong buổi lễ?",
      en: "What Does a Tea Ceremony MC Do?",
    },
    category: "gia_tien",
    tiktokId: "7720805400064445702",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7720805400064445702",
  },
};

export const NEW_VIDEO_IDS = [
  "tk-vows-hungary-hoang-hon",
  "tk-love-story-thinh-ngan",
  "tk-re-entrance-hungary",
  "tk-game-kahoot",
  "tk-after-party-dj",
  "tk-mc-gia-tien-lam-gi",
];

const EXCLUDED_VIDEO_IDS = new Set<string>([
  "12-9-mathias-yen-phuong",
  "08-5-le-tiec-toi",
  "18-le-song-ngu-truyen-thong",
  "duy-quynh-mitchell-01-quynh-mitchell",
  "09-6",
  "02-10",
]);

export const ALL_VIDEOS: CuratedVideo[] = (
  manifest.videos as ManifestVideo[]
)
  .filter((v) => !EXCLUDED_VIDEO_IDS.has(v.id))
  .map((v) => {
    const meta = VIDEO_META[v.driveId] ?? {
      title: { vi: v.title, en: v.title },
      category: "reception" as const,
    };
    return {
      ...v,
      videoSrc: v.videoSrc ?? `/api/video/${v.id}`,
      localizedTitle: meta.title,
      category: meta.category,
      tiktokId: meta.tiktokId,
      tiktokUrl: meta.tiktokUrl,
    };
  });

const FEEDBACK_META: Record<
  string,
  {
    coupleName: LocalizedText;
    ceremonyContext: LocalizedText;
    quote: LocalizedText;
    tiktokId?: string;
    tiktokUrl?: string;
  }
> = {
  "08-diem-billy": {
    coupleName: { vi: "Cô dâu Diễm & Chú rể Billy", en: "Bride Diem & Groom Billy" },
    ceremonyContext: { vi: "Lễ Đính Hôn Song ngữ", en: "Bilingual Engagement Ceremony" },
    quote: {
      vi: "Cảm ơn Daisy rất nhiều vì đã giúp mọi nghi thức hôm nay diễn ra thật trọn vẹn và suôn sẻ. Gia đình rất vinh dự khi có bạn đồng hành.",
      en: "Thank you Daisy! And really appreciate you for making everything very smooth today. We are very honoured to have you here.",
    },
  },
  "09-ngan-khoa": {
    coupleName: { vi: "Cô dâu Kiều Ngân & Chú rể Đăng Khoa", en: "Bride Kieu Ngan & Groom Dang Khoa" },
    ceremonyContext: { vi: "Tiệc cưới Song ngữ", en: "Bilingual Wedding Reception" },
    quote: {
      vi: "Ôi ba mẹ em khen á, nói vui, biết vậy đã book chị về từ sớm luôn.",
      en: "My parents kept praising how lively and joyful the wedding was, saying they wished they had booked you even sooner.",
    },
  },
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
    tiktokId: "7683863018802826504",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7683863018802826504",
  },
  "07-feedback-cd": {
    coupleName: { vi: "Dâu Rể & Người Thân Sau Tiệc", en: "Couples & Families After the Reception" },
    ceremonyContext: { vi: "Video Phỏng Vấn Trực Tiếp", en: "Live Post Wedding Video Feedback" },
    quote: {
      vi: "Những lời chúc và nụ cười rạng rỡ từ cô dâu, chú rể cùng người thân ngay sau khoảnh khắc khép lại bữa tiệc.",
      en: "Genuine smiles and spontaneous reflections from the bride, groom, and family guests right after the wedding reception.",
    },
    tiktokId: "7714244605029403911",
    tiktokUrl:
      "https://www.tiktok.com/@nhuweddinghost/video/7714244605029403911",
  },
};

export const ALL_FEEDBACKS: CuratedFeedback[] = (
  manifest.feedbacks as ManifestFeedback[]
).map((fb) => {
  const meta = FEEDBACK_META[fb.id] ?? {
    coupleName: { vi: fb.title, en: fb.title },
    ceremonyContext: { vi: "Phản hồi Dâu Rể", en: "Couple Feedback" },
    quote: { vi: "", en: "" },
  };
  return {
    ...fb,
    videoSrc: fb.isVideo ? (fb.videoSrc ?? `/api/video/${fb.id}`) : null,
    ...meta,
  };
});
