import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';

// ⚡ PERFORMANCE OPTIMIZATION: Lazy load heavy components with dynamic imports
// This reduces initial bundle size and improves First Contentful Paint (FCP)

// Hero Section - Don't render on server (Three.js requires browser)
const HeroSection = dynamic(() => import('@/components/CargoFlowSplash'), {
  ssr: false, // Three.js requires window/browser APIs
  loading: () => (
    <div style={{
      height: '100vh',
      background: 'linear-gradient(to bottom, #000000, #0a0a1a)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        color: '#60a5fa',
        fontSize: '24px',
        fontWeight: 'bold',
        animation: 'pulse 2s infinite',
      }}>
        Loading...
      </div>
    </div>
  ),
});

// Features Section - Lazy load (contains GSAP animations)
const FeaturesSection = dynamic(() => import('@/components/FeaturesSection'), {
  loading: () => (
    <div style={{
      minHeight: '100vh',
      background: '#000000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{ color: '#a78bfa' }}>Loading Features...</div>
    </div>
  ),
});

// Services Section - Lazy load
const ServicesSection = dynamic(() => import('@/components/ServicesSection'), {
  loading: () => (
    <div style={{
      minHeight: '100vh',
      background: '#000000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{ color: '#ec4899' }}>Loading Services...</div>
    </div>
  ),
});

// Tracking Demo - Lazy load (contains GSAP + Lottie)
const TrackingDemo = dynamic(() => import('@/components/TrackingDemo'), {
  loading: () => (
    <div style={{
      minHeight: '100vh',
      background: '#000000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{ color: '#f59e0b' }}>Loading Tracking Demo...</div>
    </div>
  ),
});

// CTA Section - Lazy load (bottom of page)
const CTASection = dynamic(() => import('@/components/CTASection'), {
  loading: () => (
    <div style={{
      minHeight: '60vh',
      background: '#000000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{ color: '#10b981' }}>Loading...</div>
    </div>
  ),
});

export default function Home() {
  return (
    <>
      {/* Navbar loads immediately (lightweight component) */}
      <Navbar />
      
      <section id="home">
        {/* ⚡ Three.js hero - lazy loaded, no SSR */}
        <HeroSection />
      </section>
 
      <section id="features">
        {/* ⚡ GSAP animations - lazy loaded */}
        <FeaturesSection />
      </section>

      <section id="services">
        {/* ⚡ Lazy loaded */}
        <ServicesSection />
      </section>
      
      <section id="tracking">
        {/* ⚡ GSAP + Lottie - lazy loaded */}
        <TrackingDemo />
      </section>

      <section id="contact">
        {/* ⚡ Bottom section - lazy loaded */}
        <CTASection />
      </section>
    </>
  );
}