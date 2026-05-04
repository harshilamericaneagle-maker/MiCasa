import { AboutSection } from "@/components/AboutSection";
import { ContactCTA } from "@/components/ContactCTA";
import { FeaturedFavorites } from "@/components/FeaturedFavorites";
import { FloatingMobileCTA } from "@/components/FloatingMobileCTA";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LocationSection } from "@/components/LocationSection";
import { MenuSection } from "@/components/MenuSection";
import { QuickActionBar } from "@/components/QuickActionBar";
import { ReviewsSection } from "@/components/ReviewsSection";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <QuickActionBar />
      <MenuSection />
      <FeaturedFavorites />
      <AboutSection />
      <ReviewsSection />
      <GallerySection />
      <LocationSection />
      <ContactCTA />
      <Footer />
      <FloatingMobileCTA />
    </>
  );
}
