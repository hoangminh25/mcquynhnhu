import { SparkleCanvas } from "@/components/SparkleCanvas";
import { CursorSparkles } from "@/components/CursorSparkles";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { AwardSection } from "@/components/AwardSection";
import { ServicesSection } from "@/components/ServicesSection";
import { GallerySection } from "@/components/GallerySection";
import { VideoSection } from "@/components/VideoSection";
import { FeedbackSection } from "@/components/FeedbackSection";
import { BrandsSection } from "@/components/BrandsSection";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="relative w-full min-h-screen overflow-x-clip">
      <SparkleCanvas />
      <CursorSparkles />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <AwardSection />
      <ServicesSection />
      <GallerySection />
      <VideoSection />
      <FeedbackSection />
      <BrandsSection />
      <BookingSection />
      <Footer />
    </main>
  );
}
