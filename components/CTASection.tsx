'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './CTASection.module.css';

export default function CTASection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // scroll-driven scale — untouched
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);

  return (
    <section ref={ref} className={styles.cta}>

      {/* Scroll-driven parallax background — untouched */}
      <motion.div className={styles.background} style={{ scale }}>
        <div className={styles.gradient}></div>
        <div className={styles.gridPattern}></div>
      </motion.div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className={styles.content}
      >
        {/* Label badge */}
        <motion.div
          className={styles.badge}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className={styles.badgeDot}></span>
          Get Started
        </motion.div>

        {/* "Ready to Transform Your" upright white, "Logistics?" would be italic gold
            — split across two lines for the editorial look */}
        <h2 className={styles.title}>
          Ready to Transform<br />
          <span style={{
            fontStyle: 'italic',
            color: '#C9A84C',
            WebkitTextFillColor: '#C9A84C',
          }}>
            Your Logistics?
          </span>
        </h2>

        <p className={styles.subtitle}>
          Join thousands of businesses tracking their cargo with confidence
        </p>

        {/* Buttons — all hover/tap animations untouched */}
        <div className={styles.buttonGroup}>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            className={styles.primaryBtn}
          >
            Get Started Free
            <span className={styles.arrow}>→</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            className={styles.secondaryBtn}
          >
            Schedule Demo
          </motion.button>
        </div>

        {/* Trust badges */}
        <div className={styles.trustBadges}>
          <motion.div
            className={styles.badge2}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <span>✓</span> No Credit Card Required
          </motion.div>
          <motion.div
            className={styles.badge2}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <span>✓</span> 14-Day Free Trial
          </motion.div>
          <motion.div
            className={styles.badge2}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <span>✓</span> Cancel Anytime
          </motion.div>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>© 2026 CargoFlow. All rights reserved.</p>
        <div className={styles.links}>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact</a>
        </div>
      </footer>

    </section>
  );
}