'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './PinnedScrollAnimation.module.css';

// ⚡ OPTIMIZATION: Lazy load GSAP only when component is in viewport
const loadGSAP = async () => {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger')
  ]);
  gsap.registerPlugin(ScrollTrigger);
  return { gsap, ScrollTrigger };
};

export default function PinnedScrollAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement[]>([]);
  const [gsapLoaded, setGsapLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // ⚡ OPTIMIZATION: Detect mobile devices - disable heavy animations
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // ⚡ OPTIMIZATION: Only load GSAP when component is near viewport
  useEffect(() => {
    if (isMobile) return; // Skip GSAP on mobile

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !gsapLoaded) {
            loadGSAP().then(({ gsap, ScrollTrigger }) => {
              setGsapLoaded(true);
              initAnimations(gsap, ScrollTrigger);
            });
            observerRef.current?.disconnect();
          }
        });
      },
      { rootMargin: '200px' } // Load 200px before entering viewport
    );

    if (containerRef.current) {
      observerRef.current.observe(containerRef.current);
    }

    return () => {
      observerRef.current?.disconnect();
    };
  }, [gsapLoaded, isMobile]);

  const initAnimations = (gsap: any, ScrollTrigger: any) => {
    const ctx = gsap.context(() => {
      const panels = panelsRef.current;
      
      // ⚡ OPTIMIZATION: Reduce scrub value for smoother performance
      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 0.5, // Reduced from 1 for better performance
          snap: {
            snapTo: 1 / (panels.length - 1),
            duration: { min: 0.2, max: 0.4 }, // Faster snapping
            ease: 'power1.inOut'
          },
          end: () => "+=" + (containerRef.current?.offsetWidth || 0) * panels.length,
          // ⚡ OPTIMIZATION: Invalidate on resize for better performance
          invalidateOnRefresh: true,
        },
      });

      // ⚡ OPTIMIZATION: Simplified panel animations (removed containerAnimation)
      panels.forEach((panel) => {
        const content = panel.querySelector(`.${styles.panelContent}`);
        const image = panel.querySelector(`.${styles.panelImage}`);
        
        if (content) {
          gsap.from(content, {
            scrollTrigger: {
              trigger: panel,
              start: 'left center',
              toggleActions: 'play none none reverse',
              // ⚡ OPTIMIZATION: Only animate once
              once: true,
            },
            y: 50, // Reduced from 100 for subtler effect
            opacity: 0,
            duration: 0.8, // Reduced from 1
            ease: 'power2.out', // Changed from power3 for better performance
          });
        }

        if (image) {
          gsap.from(image, {
            scrollTrigger: {
              trigger: panel,
              start: 'left center',
              toggleActions: 'play none none reverse',
              // ⚡ OPTIMIZATION: Only animate once
              once: true,
            },
            scale: 0.9, // Reduced from 0.8 for subtler effect
            opacity: 0,
            duration: 0.8, // Reduced from 1.2
            ease: 'power2.out', // Changed from power3
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  };

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !panelsRef.current.includes(el)) {
      panelsRef.current.push(el);
    }
  };

  // ⚡ OPTIMIZATION: Mobile fallback - simple vertical scroll
  if (isMobile) {
    return (
      <div className={styles.mobileContainer}>
        {/* Mobile version - simple vertical scroll, no GSAP */}
        <div className={styles.mobileContent}>
          {/* Panel 1 */}
          <div className={`${styles.mobilePanel} ${styles.panel1}`}>
            <div className={styles.panelContent}>
              <h2 className={styles.panelTitle}>Global Logistics Network</h2>
              <p className={styles.panelText}>
                Connect your business to the world with our comprehensive shipping solutions
              </p>
              <div className={styles.features}>
                <div className={styles.feature}>
                  <span className={styles.checkmark}>✓</span>
                  Real-time tracking
                </div>
                <div className={styles.feature}>
                  <span className={styles.checkmark}>✓</span>
                  24/7 customer support
                </div>
                <div className={styles.feature}>
                  <span className={styles.checkmark}>✓</span>
                  Customs clearance
                </div>
              </div>
            </div>
            <div className={styles.panelImage}>
              <div className={styles.iconCircle}>🌍</div>
            </div>
          </div>

          {/* Panel 2 */}
          <div className={`${styles.mobilePanel} ${styles.panel2}`}>
            <div className={styles.panelContent}>
              <h2 className={styles.panelTitle}>Ocean Freight Excellence</h2>
              <p className={styles.panelText}>
                Cost-effective shipping for large cargo volumes across all major trade routes
              </p>
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <div className={styles.statNumber}>15,000+</div>
                  <div className={styles.statLabel}>Containers/Month</div>
                </div>
                <div className={styles.stat}>
                  <div className={styles.statNumber}>120+</div>
                  <div className={styles.statLabel}>Ports Worldwide</div>
                </div>
              </div>
            </div>
            <div className={styles.panelImage}>
              <div className={styles.iconCircle}>🚢</div>
            </div>
          </div>

          {/* Panel 3 */}
          <div className={`${styles.mobilePanel} ${styles.panel3}`}>
            <div className={styles.panelContent}>
              <h2 className={styles.panelTitle}>Express Air Delivery</h2>
              <p className={styles.panelText}>
                Time-critical shipments delivered fast with our global air cargo network
              </p>
              <div className={styles.timeline}>
                <div className={styles.timelineStep}>
                  <div className={styles.stepNumber}>1</div>
                  <div className={styles.stepText}>Pickup within 2 hours</div>
                </div>
                <div className={styles.timelineStep}>
                  <div className={styles.stepNumber}>2</div>
                  <div className={styles.stepText}>Customs cleared same day</div>
                </div>
                <div className={styles.timelineStep}>
                  <div className={styles.stepNumber}>3</div>
                  <div className={styles.stepText}>Delivered in 24-48 hours</div>
                </div>
              </div>
            </div>
            <div className={styles.panelImage}>
              <div className={styles.iconCircle}>✈️</div>
            </div>
          </div>

          {/* Panel 4 */}
          <div className={`${styles.mobilePanel} ${styles.panel4}`}>
            <div className={styles.panelContent}>
              <h2 className={styles.panelTitle}>Smart Tracking Technology</h2>
              <p className={styles.panelText}>
                Monitor your shipments in real-time with AI-powered logistics platform
              </p>
              <div className={styles.techFeatures}>
                <div className={styles.techCard}>
                  <div className={styles.techIcon}>📱</div>
                  <div className={styles.techTitle}>Mobile App</div>
                  <div className={styles.techDesc}>Track on the go</div>
                </div>
                <div className={styles.techCard}>
                  <div className={styles.techIcon}>🤖</div>
                  <div className={styles.techTitle}>AI Predictions</div>
                  <div className={styles.techDesc}>Accurate ETAs</div>
                </div>
                <div className={styles.techCard}>
                  <div className={styles.techIcon}>📊</div>
                  <div className={styles.techTitle}>Analytics</div>
                  <div className={styles.techDesc}>Data insights</div>
                </div>
              </div>
            </div>
            <div className={styles.panelImage}>
              <div className={styles.iconCircle}>💻</div>
            </div>
          </div>

          {/* Panel 5 */}
          <div className={`${styles.mobilePanel} ${styles.panel5}`}>
            <div className={styles.panelContent}>
              <h2 className={styles.panelTitle}>Ready to Ship?</h2>
              <p className={styles.panelText}>
                Get an instant quote and start shipping with the world's most reliable logistics partner
              </p>
              <div className={styles.ctaButtons}>
                <button className={styles.primaryBtn}>Get Quote Now</button>
                <button className={styles.secondaryBtn}>Contact Sales</button>
              </div>
              <div className={styles.trustBadges}>
                <div className={styles.badge}>⭐ 4.9/5 Rating</div>
                <div className={styles.badge}>🏆 ISO Certified</div>
                <div className={styles.badge}>🔒 Fully Insured</div>
              </div>
            </div>
            <div className={styles.panelImage}>
              <div className={styles.iconCircle}>🚀</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Desktop version with GSAP horizontal scroll
  return (
    <div ref={containerRef} className={styles.container}>
      {/* ⚡ OPTIMIZATION: Show loading state while GSAP loads */}
      {!gsapLoaded && (
        <div className={styles.loadingPlaceholder}>
          <div className={styles.loadingSpinner}>Loading...</div>
        </div>
      )}
      
      <div 
        ref={contentRef} 
        className={styles.content}
        style={{
          // ⚡ OPTIMIZATION: GPU acceleration hints
          willChange: gsapLoaded ? 'transform' : 'auto',
          transform: 'translateZ(0)', // Force GPU layer
        }}
      >
        {/* Panel 1 - Introduction */}
        <div ref={addToRefs} className={`${styles.panel} ${styles.panel1}`}>
          <div className={styles.panelContent}>
            <h2 className={styles.panelTitle}>Global Logistics Network</h2>
            <p className={styles.panelText}>
              Connect your business to the world with our comprehensive shipping solutions
            </p>
            <div className={styles.features}>
              <div className={styles.feature}>
                <span className={styles.checkmark}>✓</span>
                Real-time tracking
              </div>
              <div className={styles.feature}>
                <span className={styles.checkmark}>✓</span>
                24/7 customer support
              </div>
              <div className={styles.feature}>
                <span className={styles.checkmark}>✓</span>
                Customs clearance
              </div>
            </div>
          </div>
          <div className={styles.panelImage}>
            <div className={styles.iconCircle}>🌍</div>
          </div>
        </div>

        {/* Panel 2 - Sea Freight */}
        <div ref={addToRefs} className={`${styles.panel} ${styles.panel2}`}>
          <div className={styles.panelContent}>
            <h2 className={styles.panelTitle}>Ocean Freight Excellence</h2>
            <p className={styles.panelText}>
              Cost-effective shipping for large cargo volumes across all major trade routes
            </p>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <div className={styles.statNumber}>15,000+</div>
                <div className={styles.statLabel}>Containers/Month</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>120+</div>
                <div className={styles.statLabel}>Ports Worldwide</div>
              </div>
            </div>
          </div>
          <div className={styles.panelImage}>
            <div className={styles.iconCircle}>🚢</div>
          </div>
        </div>

        {/* Panel 3 - Air Freight */}
        <div ref={addToRefs} className={`${styles.panel} ${styles.panel3}`}>
          <div className={styles.panelContent}>
            <h2 className={styles.panelTitle}>Express Air Delivery</h2>
            <p className={styles.panelText}>
              Time-critical shipments delivered fast with our global air cargo network
            </p>
            <div className={styles.timeline}>
              <div className={styles.timelineStep}>
                <div className={styles.stepNumber}>1</div>
                <div className={styles.stepText}>Pickup within 2 hours</div>
              </div>
              <div className={styles.timelineStep}>
                <div className={styles.stepNumber}>2</div>
                <div className={styles.stepText}>Customs cleared same day</div>
              </div>
              <div className={styles.timelineStep}>
                <div className={styles.stepNumber}>3</div>
                <div className={styles.stepText}>Delivered in 24-48 hours</div>
              </div>
            </div>
          </div>
          <div className={styles.panelImage}>
            <div className={styles.iconCircle}>✈️</div>
          </div>
        </div>

        {/* Panel 4 - Technology */}
        <div ref={addToRefs} className={`${styles.panel} ${styles.panel4}`}>
          <div className={styles.panelContent}>
            <h2 className={styles.panelTitle}>Smart Tracking Technology</h2>
            <p className={styles.panelText}>
              Monitor your shipments in real-time with AI-powered logistics platform
            </p>
            <div className={styles.techFeatures}>
              <div className={styles.techCard}>
                <div className={styles.techIcon}>📱</div>
                <div className={styles.techTitle}>Mobile App</div>
                <div className={styles.techDesc}>Track on the go</div>
              </div>
              <div className={styles.techCard}>
                <div className={styles.techIcon}>🤖</div>
                <div className={styles.techTitle}>AI Predictions</div>
                <div className={styles.techDesc}>Accurate ETAs</div>
              </div>
              <div className={styles.techCard}>
                <div className={styles.techIcon}>📊</div>
                <div className={styles.techTitle}>Analytics</div>
                <div className={styles.techDesc}>Data insights</div>
              </div>
            </div>
          </div>
          <div className={styles.panelImage}>
            <div className={styles.iconCircle}>💻</div>
          </div>
        </div>

        {/* Panel 5 - CTA */}
        <div ref={addToRefs} className={`${styles.panel} ${styles.panel5}`}>
          <div className={styles.panelContent}>
            <h2 className={styles.panelTitle}>Ready to Ship?</h2>
            <p className={styles.panelText}>
              Get an instant quote and start shipping with the world's most reliable logistics partner
            </p>
            <div className={styles.ctaButtons}>
              <button className={styles.primaryBtn}>Get Quote Now</button>
              <button className={styles.secondaryBtn}>Contact Sales</button>
            </div>
            <div className={styles.trustBadges}>
              <div className={styles.badge}>⭐ 4.9/5 Rating</div>
              <div className={styles.badge}>🏆 ISO Certified</div>
              <div className={styles.badge}>🔒 Fully Insured</div>
            </div>
          </div>
          <div className={styles.panelImage}>
            <div className={styles.iconCircle}>🚀</div>
          </div>
        </div>
      </div>
    </div>
  );
}