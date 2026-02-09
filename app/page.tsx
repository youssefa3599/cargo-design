import Navbar from '@/components/Navbar';
import HeroSection from '@/components/CargoFlowSplash';
import FeaturesSection from '@/components/FeaturesSection';
import ServicesSection from '@/components/ServicesSection';
import TrackingDemo from '@/components/TrackingDemo';
import CTASection from '@/components/CTASection';

export default function Home() {
  return (
    <>
      <Navbar />
      
      <section id="home">
        <HeroSection />
      </section>
 
      <section id="features">
        <FeaturesSection />
      </section>

      <section id="services">
        <ServicesSection />
      </section>
      
      <section id="tracking">
        <TrackingDemo />
      </section>

      <section id="contact">
        <CTASection />
      </section>
    </>
  );
}