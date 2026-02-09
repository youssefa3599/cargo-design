'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './TextRevealScroll.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function TextRevealScroll() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split text animation
      const splitText = document.querySelectorAll('.split-text');
      splitText.forEach((text) => {
        const words = text.textContent?.split(' ') || [];
        text.innerHTML = words
          .map((word) => `<span class="word">${word}</span>`)
          .join(' ');

        gsap.from(text.querySelectorAll('.word'), {
          scrollTrigger: {
            trigger: text,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 1,
          },
          opacity: 0.2,
          y: 30,
          stagger: 0.05,
        });
      });

      // Mask reveal animation
      gsap.from('.mask-reveal', {
        scrollTrigger: {
          trigger: '.mask-section',
          start: 'top 70%',
          end: 'top 20%',
          scrub: 1,
        },
        clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)',
        duration: 1.5,
      });

      // Character by character reveal
      const charText = document.querySelectorAll('.char-reveal');
      charText.forEach((text) => {
        const chars = text.textContent?.split('') || [];
        text.innerHTML = chars
          .map((char) => `<span class="char">${char === ' ' ? '&nbsp;' : char}</span>`)
          .join('');

        gsap.from(text.querySelectorAll('.char'), {
          scrollTrigger: {
            trigger: text,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
          opacity: 0,
          y: 50,
          rotationX: -90,
          stagger: 0.03,
          duration: 0.8,
          ease: 'back.out(1.7)',
        });
      });

      // Line draw animation
      gsap.from('.draw-line', {
        scrollTrigger: {
          trigger: '.lines-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.inOut',
      });

      // Gradient text reveal
      gsap.from('.gradient-reveal', {
        scrollTrigger: {
          trigger: '.gradient-section',
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1,
        },
        backgroundPosition: '200% center',
        duration: 2,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={styles.container}>
      {/* Word by Word Reveal */}
      <section className={styles.section}>
        <h2 className={`${styles.title} split-text`}>
          Your Cargo Travels the World While You Track Every Mile
        </h2>
        <p className={`${styles.subtitle} split-text`}>
          Experience seamless logistics with real-time visibility across air, sea, and land transportation networks
        </p>
      </section>

      {/* Mask Reveal */}
      <section className={`${styles.section} mask-section`}>
        <div className={styles.maskContainer}>
          <h2 className={`${styles.largeTitle} mask-reveal`}>
            Speed. Reliability. Trust.
          </h2>
        </div>
        <div className={styles.features}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>⚡</div>
            <h3>Lightning Fast</h3>
            <p>Express delivery in 24-48 hours</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🎯</div>
            <h3>98% On-Time</h3>
            <p>Industry-leading delivery performance</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🔒</div>
            <h3>Fully Insured</h3>
            <p>Complete cargo protection</p>
          </div>
        </div>
      </section>

      {/* Character Reveal */}
      <section className={styles.section}>
        <h2 className={`${styles.animatedTitle} char-reveal`}>
          GLOBAL LOGISTICS NETWORK
        </h2>
        <div className={styles.statsGrid}>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>15,000+</div>
            <div className={styles.statText}>Shipments Monthly</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>150+</div>
            <div className={styles.statText}>Countries Served</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statNumber}>24/7</div>
            <div className={styles.statText}>Customer Support</div>
          </div>
        </div>
      </section>

      {/* Line Draw Animation */}
      <section className={`${styles.section} lines-section`}>
        <h2 className={styles.title}>Our Process</h2>
        <div className={styles.process}>
          <div className={styles.processStep}>
            <div className={`${styles.processLine} draw-line`}></div>
            <div className={styles.processContent}>
              <div className={styles.stepNumber}>01</div>
              <h3>Request Quote</h3>
              <p>Get instant pricing for your shipment needs</p>
            </div>
          </div>
          <div className={styles.processStep}>
            <div className={`${styles.processLine} draw-line`}></div>
            <div className={styles.processContent}>
              <div className={styles.stepNumber}>02</div>
              <h3>Book & Pay</h3>
              <p>Secure your shipment with easy online payment</p>
            </div>
          </div>
          <div className={styles.processStep}>
            <div className={`${styles.processLine} draw-line`}></div>
            <div className={styles.processContent}>
              <div className={styles.stepNumber}>03</div>
              <h3>Track Journey</h3>
              <p>Monitor real-time location and status updates</p>
            </div>
          </div>
          <div className={styles.processStep}>
            <div className={`${styles.processLine} draw-line`}></div>
            <div className={styles.processContent}>
              <div className={styles.stepNumber}>04</div>
              <h3>Receive Cargo</h3>
              <p>Safe delivery to your specified destination</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gradient Text Reveal */}
      <section className={`${styles.section} gradient-section`}>
        <h2 className={`${styles.gradientTitle} gradient-reveal`}>
          Ready to Ship Your Cargo?
        </h2>
        <p className={styles.gradientSubtitle}>
          Join thousands of businesses that trust us with their logistics
        </p>
        <div className={styles.ctaContainer}>
          <button className={styles.ctaPrimary}>Get Started Now</button>
          <button className={styles.ctaSecondary}>Talk to Sales</button>
        </div>
      </section>
    </div>
  );
}