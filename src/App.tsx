import { lazy, Suspense } from "react";
import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/sections/HeroSection";
import StatsSection from "./components/sections/StatsSection";
import { LanguageProvider } from "./context/LanguageContext";

// Lazy load below-the-fold components
const AboutSection = lazy(() => import("./components/sections/AboutSection"));
const ServicesSection = lazy(() => import("./components/sections/ServicesSection"));
const ProjectsSection = lazy(() => import("./components/sections/ProjectsSection"));
const ClientsSection = lazy(() => import("./components/sections/ClientsSection"));
const AchievementsSection = lazy(() => import("./components/sections/AchievementsSection"));
const ContactSection = lazy(() => import("./components/sections/ContactSection"));
const Footer = lazy(() => import("./components/layout/Footer"));

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen font-body">
        <Navbar />
        <main>
          {/* Above the fold (load immediately) */}
          <HeroSection />
          <StatsSection />

          {/* Below the fold (lazy loaded) */}
          <Suspense fallback={<div className="h-32 flex items-center justify-center text-medium-green">Loading...</div>}>
            <AboutSection />
            <ServicesSection />
            <ProjectsSection />
            <ClientsSection />
            <AchievementsSection />
            <ContactSection />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </LanguageProvider>
  );
}
