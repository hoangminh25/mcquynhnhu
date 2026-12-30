import type { Metadata } from "next";
import { Be_Vietnam_Pro, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import { MusicPlayer } from "@/components/MusicPlayer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mcquynhnhu.com"),
  title: "MC Song Ngữ Quỳnh Như | Bilingual Wedding Host",
  description:
    "MC Song Ngữ Quỳnh Như chuyên dẫn tiệc cưới song ngữ Anh và Việt, Lễ Vows thân mật, Ballroom sang trọng và Lễ Gia Tiên truyền thống tại Việt Nam và quốc tế.",
  icons: {
    icon: "/images/brand/logo-mau.png",
  },
  openGraph: {
    title: "MC Song Ngữ Quỳnh Như | Bilingual Wedding Host",
    description:
      "Chạm vào cảm xúc, Kết nối đa nền văn hoá. Á Quân Vietnam Wedding Host 2026 với hơn 6 năm kinh nghiệm và 300+ cặp đôi Việt và quốc tế.",
    images: [
      {
        url: "/images/brand/og-preview-2939.jpg",
        width: 1200,
        height: 630,
        alt: "MC Song Ngữ Quỳnh Như | Bilingual Wedding Host",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MC Song Ngữ Quỳnh Như | Bilingual Wedding Host",
    description:
      "Chạm vào cảm xúc, Kết nối đa nền văn hoá. Á Quân Vietnam Wedding Host 2026 với hơn 6 năm kinh nghiệm và 300+ cặp đôi Việt và quốc tế.",
    images: ["/images/brand/og-preview-2939.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${cormorant.variable} ${beVietnam.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F1E6] text-[#1E352A] selection:bg-[#789575] selection:text-[#FFFDF6]">
        <LanguageProvider>
          {children}
          <MusicPlayer />
        </LanguageProvider>
      </body>
    </html>
  );
}
