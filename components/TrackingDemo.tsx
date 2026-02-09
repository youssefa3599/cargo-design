'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './TrackingDemo.module.css';

interface RoadmapStep {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  gradient: string;
  details: {
    description: string;
    features: string[];
    timeline: string;
    requirements: string[];
  };
}

const roadmapSteps: RoadmapStep[] = [
  {
    id: 1,
    title: "Request Quote",
    subtitle: "Get Instant Pricing",
    icon: "💰",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    details: {
      description: "Start your shipment journey by requesting a personalized quote. Our AI-powered system analyzes your cargo details and provides instant, transparent pricing.",
      features: [
        "Instant price calculation",
        "Multiple shipping options",
        "Compare carriers & routes",
        "Volume discounts available",
        "No hidden fees guarantee"
      ],
      timeline: "2-5 minutes",
      requirements: [
        "Cargo dimensions & weight",
        "Pickup & delivery locations",
        "Preferred delivery timeframe",
        "Special handling needs (if any)"
      ]
    }
  },
  {
    id: 2,
    title: "Book Shipment",
    subtitle: "Confirm & Schedule",
    icon: "📦",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    details: {
      description: "Secure your shipment with just a few clicks. Choose your preferred carrier, schedule pickup, and complete the booking process through our streamlined platform.",
      features: [
        "One-click booking confirmation",
        "Flexible pickup scheduling",
        "Digital documentation upload",
        "Automatic customs paperwork",
        "Insurance options available"
      ],
      timeline: "5-10 minutes",
      requirements: [
        "Confirmed quote acceptance",
        "Shipper & consignee details",
        "Cargo description & value",
        "Customs documentation",
        "Payment information"
      ]
    }
  },
  {
    id: 3,
    title: "Prepare Cargo",
    subtitle: "Package & Label",
    icon: "📋",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    details: {
      description: "Ensure your cargo is ready for transit with our comprehensive preparation guidelines. Download shipping labels and packing instructions tailored to your shipment.",
      features: [
        "Auto-generated shipping labels",
        "Packing guidelines & videos",
        "Hazmat handling instructions",
        "Print-ready documentation",
        "QR code tracking labels"
      ],
      timeline: "1-24 hours",
      requirements: [
        "Proper packaging materials",
        "Printed shipping labels",
        "Cargo inspection checklist",
        "Completed packing list",
        "Attached customs forms"
      ]
    }
  },
  {
    id: 4,
    title: "Pickup & Transit",
    subtitle: "Live Tracking Active",
    icon: "🚚",
    gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    details: {
      description: "Your cargo is now in motion! Track every mile with real-time GPS updates, receive milestone notifications, and access live support throughout the journey.",
      features: [
        "Real-time GPS tracking",
        "Automated status updates",
        "ETA predictions with AI",
        "Photo documentation at checkpoints",
        "24/7 customer support access"
      ],
      timeline: "3-30 days (route dependent)",
      requirements: [
        "Cargo ready at pickup location",
        "Authorized personnel available",
        "All documentation prepared",
        "Clear access for carrier vehicle",
        "Active tracking app installed"
      ]
    }
  },
  {
    id: 5,
    title: "Customs Clearance",
    subtitle: "Documentation Processing",
    icon: "🏛️",
    gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    details: {
      description: "Navigate international regulations seamlessly. Our customs team handles all documentation and ensures smooth clearance at border checkpoints.",
      features: [
        "Automated customs filing",
        "Expert customs brokerage",
        "Duty & tax calculation",
        "Compliance verification",
        "Real-time clearance status"
      ],
      timeline: "1-5 days",
      requirements: [
        "Commercial invoice",
        "Certificate of origin",
        "Import/export licenses",
        "Duty payment confirmation",
        "Product compliance certificates"
      ]
    }
  },
  {
    id: 6,
    title: "Final Delivery",
    subtitle: "Confirmed Arrival",
    icon: "✅",
    gradient: "linear-gradient(135deg, #13e8a0 0%, #20d077 100%)",
    details: {
      description: "Your shipment has arrived! Receive delivery confirmation with photo proof, digital signatures, and instant notification to all stakeholders.",
      features: [
        "GPS-verified delivery location",
        "Photo proof of delivery",
        "Digital signature capture",
        "Instant delivery notifications",
        "Automated invoice generation"
      ],
      timeline: "Same day confirmation",
      requirements: [
        "Authorized receiver present",
        "ID verification at delivery",
        "Inspection of cargo condition",
        "Digital signature confirmation",
        "Delivery receipt acknowledgment"
      ]
    }
  }
];

export default function ShipmentRoadmap() {
  const [selectedStep, setSelectedStep] = useState<number | null>(null);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <section className={styles.roadmap}>
      {/* Background elements */}
      <div className={styles.backgroundElements}>
        <motion.div 
          className={styles.orb1}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className={styles.orb2}
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <div className={styles.gridPattern} />
      </div>

      <div className={styles.container}>
        {/* Header */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className={styles.badge}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <motion.span 
              className={styles.badgeDot}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.8, 1, 0.8]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span>SHIPPING PROCESS</span>
          </motion.div>

          <h2>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Your Shipment Journey
            </motion.span>
            <br />
            <motion.span 
              className={styles.titleGradient}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Step by Step
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            Click on any step to explore detailed requirements and features
          </motion.p>
        </motion.div>

        {/* Roadmap Path */}
        <div className={styles.roadmapPath}>
          {/* Connecting line */}
          <motion.div 
            className={styles.pathLine}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />

          {/* Steps */}
          <div className={styles.stepsContainer}>
            {roadmapSteps.map((step, index) => (
              <motion.div
                key={step.id}
                className={styles.stepWrapper}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.6 }}
              >
                {/* Step Card */}
                <motion.div
                  className={`${styles.stepCard} ${selectedStep === step.id ? styles.active : ''}`}
                  onClick={() => setSelectedStep(selectedStep === step.id ? null : step.id)}
                  onHoverStart={() => setHoveredStep(step.id)}
                  onHoverEnd={() => setHoveredStep(null)}
                  whileHover={{ y: -10, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    background: selectedStep === step.id ? step.gradient : undefined
                  }}
                >
                  {/* Gradient border */}
                  <motion.div 
                    className={styles.cardBorder}
                    style={{ background: step.gradient }}
                    animate={{
                      opacity: hoveredStep === step.id || selectedStep === step.id ? 1 : 0
                    }}
                  />

                  {/* Step number */}
                  <div className={styles.stepNumber}>
                    <span>{step.id}</span>
                  </div>

                  {/* Icon */}
                  <motion.div 
                    className={styles.stepIcon}
                    animate={{
                      scale: selectedStep === step.id ? 1.2 : 1,
                      rotate: selectedStep === step.id ? 360 : 0
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    {step.icon}
                  </motion.div>

                  {/* Content */}
                  <div className={styles.stepContent}>
                    <h3>{step.title}</h3>
                    <p>{step.subtitle}</p>
                  </div>

                  {/* Expand indicator */}
                  <motion.div 
                    className={styles.expandIcon}
                    animate={{
                      rotate: selectedStep === step.id ? 180 : 0
                    }}
                  >
                    ▼
                  </motion.div>

                  {/* Pulsing effect for active */}
                  {selectedStep === step.id && (
                    <motion.div
                      className={styles.pulseRing}
                      animate={{
                        scale: [1, 1.5],
                        opacity: [0.5, 0]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeOut"
                      }}
                    />
                  )}
                </motion.div>

                {/* Expanded Details Panel */}
                <AnimatePresence>
                  {selectedStep === step.id && (
                    <motion.div
                      className={styles.detailsPanel}
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: "auto", marginTop: 20 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <motion.div
                        className={styles.detailsContent}
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        {/* Description */}
                        <div className={styles.detailsDescription}>
                          <p>{step.details.description}</p>
                        </div>

                        {/* Timeline badge */}
                        <div className={styles.timelineBadge}>
                          <span className={styles.clockIcon}>⏱️</span>
                          <span>Estimated Time: {step.details.timeline}</span>
                        </div>

                        <div className={styles.detailsGrid}>
                          {/* Features */}
                          <div className={styles.detailsSection}>
                            <h4>
                              <span className={styles.sectionIcon}>✨</span>
                              Key Features
                            </h4>
                            <ul>
                              {step.details.features.map((feature, i) => (
                                <motion.li
                                  key={i}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.3 + i * 0.05 }}
                                >
                                  <span className={styles.checkmark}>✓</span>
                                  {feature}
                                </motion.li>
                              ))}
                            </ul>
                          </div>

                          {/* Requirements */}
                          <div className={styles.detailsSection}>
                            <h4>
                              <span className={styles.sectionIcon}>📄</span>
                              Requirements
                            </h4>
                            <ul>
                              {step.details.requirements.map((req, i) => (
                                <motion.li
                                  key={i}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.3 + i * 0.05 }}
                                >
                                  <span className={styles.bullet}>•</span>
                                  {req}
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Action button */}
                        <motion.button
                          className={styles.detailsButton}
                          style={{ background: step.gradient }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Start This Step →
                        </motion.button>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className={styles.bottomCta}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
        >
          <h3>Ready to Ship?</h3>
          <p>Start your shipment journey today with our streamlined process</p>
          <motion.button
            className={styles.ctaButton}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(102, 126, 234, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}