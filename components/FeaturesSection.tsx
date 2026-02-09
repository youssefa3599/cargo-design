'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView, Variants } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import styles from './FeaturesSection.module.css';

interface Feature {
  number: string;
  title: string;
  description: string;
  gradient: string;
  particleColor: string;
  lottieUrl: string; // Direct URL to Lottie JSON
}

const features: Feature[] = [
  {
    number: "01",
    title: "Real-Time GPS Tracking",
    description: "Monitor your shipments with pinpoint accuracy. Our advanced GPS technology provides live updates on cargo location, estimated arrival times, and route optimization.",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    particleColor: "#667eea",
    
    // 🎯 GPS/TRACKING ANIMATION:
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    lottieUrl: "https://lottie.host/f65f63fe-975c-4052-8701-d617bdd797d1/AVjqSUUkTk.lottie"
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    
  },
  {
    number: "02",
    title: "Automated Notifications",
    description: "Stay informed at every milestone. Receive instant alerts for departure, customs clearance, transit checkpoints, and delivery confirmation via SMS, email, or app.",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    particleColor: "#f093fb",
    
    // 🔔 PASTE YOUR NOTIFICATION/BELL ANIMATION URL HERE:
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    lottieUrl: "https://assets5.lottiefiles.com/packages/lf20_ysas4vcp.json"
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    
  },
  {
    number: "03",
    title: "Analytics Dashboard",
    description: "Make data-driven decisions with comprehensive insights. Track performance metrics, identify bottlenecks, and optimize your supply chain efficiency.",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    particleColor: "#4facfe",
    
    // 📊 PASTE YOUR ANALYTICS/CHART ANIMATION URL HERE:
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    lottieUrl: "https://assets9.lottiefiles.com/packages/lf20_qp1q7mct.json"
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    
  }
];

// Lottie Animation Component - Supports both .json and .lottie files
function LottieAnimation({ url, className }: { url: string; className?: string }) {
  const [dotLottie, setDotLottie] = useState<any>(null);

  const dotLottieRefCallback = (dotLottieInstance: any) => {
    setDotLottie(dotLottieInstance);
  };

  const handleMouseEnter = () => {
    if (dotLottie) {
      dotLottie.setSpeed(1.2);
      dotLottie.play();
    }
  };

  const handleMouseLeave = () => {
    if (dotLottie) {
      dotLottie.pause();
      dotLottie.setSpeed(1);
    }
  };

  return (
    <div 
      className={className}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <DotLottieReact
        src={url}
        loop
        autoplay={false}
        dotLottieRefCallback={dotLottieRefCallback}
      />
    </div>
  );
}

// Magnetic mouse follow effect
const useMagneticEffect = () => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    ref.current.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  };

  const handleMouseLeave = (ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate(0, 0)';
  };

  return { handleMouseMove, handleMouseLeave };
};

// Staggered container animation - Fixed with proper Variants type
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

// Card entrance animation with 3D transforms - Fixed with proper type
const cardVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 100,
    rotateX: -25,
    scale: 0.85
  },
  visible: { 
    opacity: 1, 
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 80,
      damping: 20,
      mass: 1.2
    }
  }
};

interface FeatureCardProps {
  feature: Feature;
  index: number;
}

function FeatureCard({ feature, index }: FeatureCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const { handleMouseMove, handleMouseLeave } = useMagneticEffect();
  
  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      className={styles.featureCard}
      onMouseMove={(e) => handleMouseMove(e, cardRef)}
      onMouseLeave={() => handleMouseLeave(cardRef)}
      whileHover={{ 
        y: -20,
        transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] }
      }}
      style={{
        perspective: "1500px",
        transformStyle: "preserve-3d"
      }}
    >
      {/* Animated gradient border */}
      <motion.div 
        className={styles.gradientBorder}
        style={{ background: feature.gradient }}
        initial={{ opacity: 0, rotate: 0 }}
        whileHover={{ 
          opacity: 1,
          rotate: 180,
          transition: { duration: 0.8, ease: "easeInOut" }
        }}
      />
      
      {/* Holographic shimmer effect */}
      <motion.div 
        className={styles.shimmerEffect}
        initial={{ x: '-100%' }}
        whileHover={{ 
          x: '200%',
          transition: { duration: 1.2, ease: "easeInOut" }
        }}
      />
      
      {/* Floating particles */}
      <div className={styles.particles}>
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className={styles.particle}
            style={{ background: feature.particleColor }}
            animate={{
              y: [0, -80, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
      
      {/* Glow sphere background */}
      <motion.div 
        className={styles.glowSphere}
        style={{ background: `radial-gradient(circle, ${feature.particleColor}40, transparent 70%)` }}
        initial={{ scale: 0, opacity: 0 }}
        whileHover={{ 
          scale: 1.5, 
          opacity: 1,
          transition: { duration: 0.6 }
        }}
      />
      
      {/* Square Lottie Animation (NO circular background) */}
      <motion.div 
        ref={iconRef}
        className={styles.iconWrapper}
        whileHover={{ 
          scale: 1.1,
          rotateY: 10,
          transition: { duration: 0.4 }
        }}
      >
        {/* Direct Lottie Animation - Square container */}
        <motion.div 
          className={styles.iconBackground}
          animate={{
            boxShadow: [
              `0 0 30px ${feature.particleColor}40`,
              `0 0 50px ${feature.particleColor}60`,
              `0 0 30px ${feature.particleColor}40`
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {/* Lottie Animation */}
          <LottieAnimation 
            url={feature.lottieUrl}
            className={styles.lottieContainer}
          />
        </motion.div>
      </motion.div>
      
      {/* Feature number with animated underline */}
      <div className={styles.numberWrapper}>
        <motion.div 
          className={styles.featureNumber}
          style={{ background: feature.gradient }}
          whileHover={{ scale: 1.1 }}
        >
          {feature.number}
        </motion.div>
        <motion.div 
          className={styles.numberUnderline}
          style={{ background: feature.gradient }}
          initial={{ width: 0 }}
          whileHover={{ width: '100%' }}
          transition={{ duration: 0.4 }}
        />
      </div>
      
      {/* Title with gradient text */}
      <motion.h3 
        className={styles.featureTitle}
        style={{ 
          background: feature.gradient,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}
        whileHover={{ scale: 1.02 }}
      >
        {feature.title}
      </motion.h3>
      
      <motion.p 
        className={styles.featureDescription}
        initial={{ opacity: 0.8 }}
        whileHover={{ opacity: 1 }}
      >
        {feature.description}
      </motion.p>
      
      {/* Animated feature line */}
      <motion.div 
        className={styles.featureLine}
        style={{ background: feature.gradient }}
        initial={{ scaleX: 0.3 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
      
      {/* Corner ornaments */}
      <motion.div 
        className={styles.cornerTL}
        style={{ borderColor: feature.particleColor }}
        initial={{ opacity: 0, scale: 0 }}
        whileHover={{ opacity: 0.6, scale: 1 }}
        transition={{ duration: 0.3 }}
      />
      <motion.div 
        className={styles.cornerBR}
        style={{ borderColor: feature.particleColor }}
        initial={{ opacity: 0, scale: 0 }}
        whileHover={{ opacity: 0.6, scale: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      />
      
      {/* Mesh gradient overlay */}
      <div 
        className={styles.meshGradient}
        style={{ 
          background: `radial-gradient(at 20% 30%, ${feature.particleColor}15, transparent 50%),
                       radial-gradient(at 80% 70%, ${feature.particleColor}10, transparent 50%)`
        }}
      />
    </motion.div>
  );
}

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-150px" });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y1 = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section ref={sectionRef} className={styles.features}>
      {/* Background elements */}
      <div className={styles.backgroundElements}>
        <motion.div 
          className={styles.orb1}
          style={{ y: y1, scale }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className={styles.orb2}
          style={{ y: y2 }}
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className={styles.orb3}
          style={{ y: y3 }}
          animate={{ opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Floating shapes */}
        <motion.div className={styles.floatingShape1} style={{ y: y1, rotate }}>
          <svg viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="90" stroke="url(#grad1)" strokeWidth="3" opacity="0.4"/>
            <circle cx="100" cy="100" r="60" stroke="url(#grad1)" strokeWidth="2" opacity="0.3"/>
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#667eea" />
                <stop offset="100%" stopColor="#764ba2" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
        
        <div className={styles.gridPattern} />
      </div>
      
      <div className={styles.container}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className={styles.header}
        >
          <motion.div 
            className={styles.badge}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.span 
              className={styles.badgeDot}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.8, 1, 0.8]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className={styles.badgeText}>POWERFUL FEATURES</span>
          </motion.div>
          
          <h2 className={styles.title}>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Why Choose{" "}
            </motion.span>
            <motion.span 
              className={styles.titleAccent}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              CargoFlow
            </motion.span>
          </h2>
          
          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Cutting-edge technology meets logistics expertise
          </motion.p>
        </motion.div>
        
        {/* Feature cards grid */}
        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}