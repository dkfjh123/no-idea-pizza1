import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import BrandIntroSection from "@/components/brand-intro-section";
import VideoSection from "@/components/video-section";
import ReviewSection from "@/components/review-section";
import PolishDoughSection from "@/components/polish-dough-section";
import MenuSection from "@/components/menu-section";
import ActualMenuSection from "@/components/actual-menu-section";
import AboutSection from "@/components/about-section";
import FranchiseSection from "@/components/franchise-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen premium-gradient font-korean">
      <Navigation />
      <HeroSection />
      <BrandIntroSection />
      <VideoSection />
      <div className="section-bg">
        <ReviewSection />
        <PolishDoughSection />
        <MenuSection />
        <ActualMenuSection />
        <AboutSection />
        <FranchiseSection />
        <ContactSection />
      </div>
      <Footer />
    </div>
  );
}
