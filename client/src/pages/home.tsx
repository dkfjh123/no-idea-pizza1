import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ReviewSection from "@/components/review-section";
import MenuSection from "@/components/menu-section";
import AboutSection from "@/components/about-section";
import FranchiseSection from "@/components/franchise-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-noidea-cream font-korean">
      <Navigation />
      <HeroSection />
      <ReviewSection />
      <MenuSection />
      <AboutSection />
      <FranchiseSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
