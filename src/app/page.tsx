import BlogSection from "./components/BlogSection";
import ClientsSection from "./components/ClientsSection";
import CommunityCards from "./components/CommunityCards";
import CommunitySection from "./components/CommunitySection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import FooterDesignSection from "./components/FooterDesignSection";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import PixelgradeSection from "./components/PixelgradeSection";
import StatsSection from "./components/StatsSection";
import TestimonialSection from "./components/TestimonialSection";
export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ClientsSection />
      <CommunitySection />
      <CommunityCards />
      <PixelgradeSection />
      <StatsSection />
      <FooterDesignSection />
      <TestimonialSection />
      <BlogSection />
      <CTASection />
      <Footer />
    </main>
  );
}
