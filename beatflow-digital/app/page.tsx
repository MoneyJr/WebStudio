import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import WorkSection from "./components/WorkSection";
import TechStackSection from "./components/TechStackSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main style={{ background: "var(--bg-base)", minHeight: "100vh" }}>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <WorkSection />
      <TechStackSection />
      <CTASection />
      <Footer />
    </main>
  );
}
