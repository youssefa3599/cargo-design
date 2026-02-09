'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './PinnedScrollAnimation.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function PinnedScrollAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Horizontal scroll animation
      const panels = panelsRef.current;
      
      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (panels.length - 1),
          end: () => "+=" + (containerRef.current?.offsetWidth || 0) * panels.length,
        },
      });

      // Animate each panel's content
      panels.forEach((panel, index) => {
        const content = panel.querySelector(`.${styles.panelContent}`);
        const image = panel.querySelector(`.${styles.panelImage}`);
        
        gsap.from(content, {
          scrollTrigger: {
            trigger: panel,
            containerAnimation: undefined,
            start: 'left center',
            toggleActions: 'play none none reverse',
          },
          y: 100,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        });

        if (image) {
          gsap.from(image, {
            scrollTrigger: {
              trigger: panel,
              containerAnimation: undefined,
              start: 'left center',
              toggleActions: 'play none none reverse',
            },
            scale: 0.8,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out',
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !panelsRef.current.includes(el)) {
      panelsRef.current.push(el);
    }
  };

  return (
    <div ref={containerRef} className={styles.container}>
      <div ref={contentRef} className={styles.content}>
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