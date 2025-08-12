import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { PlansSection } from "./components/PlansSection";
import { VideoConsultationSection } from "./components/VideoConsultationSection";
import { DoctorsSection } from "./components/DoctorsSection";
import { MobileAppSection } from "./components/MobileAppSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PlansSection />
        <VideoConsultationSection />
        <DoctorsSection />
        <MobileAppSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}