import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import AdmireSection from "@/components/AdmireSection";
import TimelineSection from "@/components/TimelineSection";
import PersonalMessage from "@/components/PersonalMessage";
import SurpriseSection from "@/components/SurpriseSection";
import Footer from "@/components/Footer";
import MusicToggle from "@/components/MusicToggle";

const Index = () => {
  return (
    <div className="min-h-screen bg-background scroll-smooth">
      <HeroSection />
      <AboutSection />
      <AdmireSection />
      <TimelineSection />
      <PersonalMessage />
      <SurpriseSection />
      <Footer />
      <MusicToggle />
    </div>
  );
};

export default Index;
