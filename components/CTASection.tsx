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
  
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);

  return (
    <section ref={ref} className={styles.cta}>
      <motion.div className={styles.background} style={{ scale }}>
        <div className={styles.gradient}></div>
        <div className={styles.gridPattern}></div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className={styles.content}
      >
        <motion.div 
          className={styles.badge}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className={styles.badgeDot}></span>
          GET STARTED
        </motion.div>
        
        <h2 className={styles.title}>Ready to Transform Your Logistics?</h2>
        <p className={styles.subtitle}>
          Join thousands of businesses tracking their cargo with confidence
        </p>
        
        <div className={styles.buttonGroup}>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 15px 40px rgba(255, 107, 53, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className={styles.primaryBtn}
          >
            Get Started Free
            <span className={styles.arrow}>→</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={styles.secondaryBtn}
          >
            Schedule Demo
          </motion.button>
        </div>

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