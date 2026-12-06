import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import ShowcaseSection from './components/ShowcaseSection';
import StatsSection from './components/StatsSection';
import GallerySection from './components/GallerySection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactPricingSection from './components/ContactPricingSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#06080f] text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ShowcaseSection />
        <StatsSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactPricingSection />
      </main>
      <Footer />
    </div>
  );
}
