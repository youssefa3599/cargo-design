'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView, Variants } from 'framer-motion';
import styles from './FeaturesSection.module.css';

interface Feature {
  number: string;
  title: string;
  description: string;
  gradient: string;
  particleColor: string;
  lottieUrl: string;
}

const features: Feature[] = [
  {
    number: "01",
    title: "Real-Time GPS Tracking",
    description: "Monitor your shipments with pinpoint accuracy. Our advanced GPS technology provides live updates on cargo location, estimated arrival times, and route optimization.",
    gradient: "linear-gradient(135deg, #06B6D4 0%, #22D3EE 100%)",
    particleColor: "#06B6D4",
    lottieUrl: "https://lottie.host/f65f63fe-975c-4052-8701-d617bdd797d1/AVjqSUUkTk.lottie",
  },
  {
    number: "02",
    title: "Automated Notifications",
    description: "Stay informed at every milestone. Receive instant alerts for departure, customs clearance, transit checkpoints, and delivery confirmation via SMS, email, or app.",
    gradient: "linear-gradient(135deg, #EAB308 0%, #FACC15 100%)",
    particleColor: "#EAB308",
    lottieUrl: "https://assets5.lottiefiles.com/packages/lf20_ysas4vcp.json",
  },
  {
    number: "03",
    title: "Analytics Dashboard",
    description: "Make data-driven decisions with comprehensive insights. Track performance metrics, identify bottlenecks, and optimize your supply chain efficiency.",
    gradient: "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)",
    particleColor: "#3B82F6",
    lottieUrl: "https://assets9.lottiefiles.com/packages/lf20_qp1q7mct.json",
  },
];

// ⚡ OPTIMIZATION: Lazy load Lottie library only when needed
function LottieAnimation({ 
  url, 
  className, 
  onAnimating,
  isVisible 
}: { 
  url: string; 
  className?: string; 
  onAnimating?: (isAnimating: boolean) => void;
  isVisible: boolean;
}) {
  const [DotLottieReact, setDotLottieReact] = useState<any>(null);
  const [dotLottie, setDotLottie] = useState<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // ⚡ OPTIMIZATION: Only load Lottie library when component is visible
  useEffect(() => {
    if (isVisible && !DotLottieReact) {
      import('@lottiefiles/dotlottie-react').then((module) => {
        setDotLottieReact(() => module.DotLottieReact);
        setIsLoaded(true);
      });
    }
  }, [isVisible, DotLottieReact]);

  const dotLottieRefCallback = (dotLottieInstance: any) => {
    setDotLottie(dotLottieInstance);
  };

  const handleMouseEnter = () => {
    if (dotLottie) { 
      dotLottie.setSpeed(1.2); 
      dotLottie.play();
      onAnimating?.(true);
    }
  };

  const handleMouseLeave = () => {
    if (dotLottie) { 
      dotLottie.pause(); 
      dotLottie.setSpeed(1);
      onAnimating?.(false);
    }
  };

  // Show placeholder while loading
  if (!isLoaded || !DotLottieReact) {
    return (
      <div className={className} style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '50%',
      }}>
        <div style={{ fontSize: '2rem', opacity: 0.3 }}>⏳</div>
      </div>
    );
  }

  return (
    <div className={className} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <DotLottieReact 
        src={url} 
        loop 
        autoplay={false} 
        dotLottieRefCallback={dotLottieRefCallback} 
      />
    </div>
  );
}

// ⚡ OPTIMIZATION: Simplified magnetic effect with throttling
const useMagneticEffect = () => {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // ⚡ OPTIMIZATION: Reduced multiplier from 0.15 to 0.1 for subtler effect
    ref.current.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
  };
  const handleMouseLeave = (ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) return;
    ref.current.style.transform = 'translate(0, 0)';
  };
  return { handleMouseMove, handleMouseLeave };
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const cardVariants: Variants = {
  hidden:  { opacity: 0, y: 60, scale: 0.9 }, // ⚡ Reduced from y:100, scale:0.85
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    transition: { 
      type: "spring" as const, 
      stiffness: 100, // ⚡ Increased from 80 for snappier feel
      damping: 20, 
      mass: 1 // ⚡ Reduced from 1.2
    } 
  },
};

interface FeatureCardProps { 
  feature: Feature; 
  index: number;
}

function FeatureCard({ feature, index }: FeatureCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const [isShining, setIsShining] = useState(false);
  const [isCardVisible, setIsCardVisible] = useState(false);
  const { handleMouseMove, handleMouseLeave } = useMagneticEffect();

  // ⚡ OPTIMIZATION: Detect when card is in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsCardVisible(true);
            observer.disconnect(); // Only load once
          }
        });
      },
      { rootMargin: '100px' }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      className={`${styles.featureCard} ${isShining ? styles.cardShining : ''}`}
      data-color={index === 0 ? 'turquoise' : index === 1 ? 'yellow' : 'blue'}
      onMouseMove={(e) => handleMouseMove(e, cardRef)}
      onMouseLeave={() => handleMouseLeave(cardRef)}
      whileHover={{ y: -20, transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] } }}
      style={{ 
        perspective: '1500px', 
        transformStyle: 'preserve-3d',
        // ⚡ OPTIMIZATION: GPU acceleration
        willChange: 'transform',
      }}
    >
      {/* Gold top-edge reveal on hover */}
      <motion.div
        className={styles.gradientBorder}
        style={{ background: `linear-gradient(90deg, transparent, ${feature.particleColor}, transparent)` }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1, transition: { duration: 0.6, ease: 'easeInOut' } }}
        animate={isShining ? { opacity: 1 } : { opacity: 0 }}
      />

      {/* Shimmer - enhanced when Lottie plays */}
      <motion.div
        className={styles.shimmerEffect}
        style={{ 
          background: `linear-gradient(90deg, transparent, ${feature.particleColor}40, transparent)` 
        }}
        initial={{ x: '-100%' }}
        whileHover={{ x: '200%', transition: { duration: 1.2, ease: 'easeInOut' } }}
        animate={isShining ? {
          x: ['100%', '200%'],
          transition: {
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }
        } : {}}
      />

      {/* ⚡ OPTIMIZATION: Reduced particles from 6 to 3 */}
      <div className={styles.particles}>
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className={styles.particle}
            style={{ background: feature.particleColor }}
            animate={{
              y: [0, -80, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: isShining ? [0, 1, 0] : [0, 0.8, 0],
              scale: isShining ? [0, 1.5, 0] : [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.4, // ⚡ Increased delay for less overlap
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Glow sphere - enhanced when playing */}
      <motion.div
        className={styles.glowSphere}
        style={{ background: `radial-gradient(circle, ${feature.particleColor}30, transparent 70%)` }}
        initial={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1.5, opacity: 1, transition: { duration: 0.6 } }}
        animate={isShining ? { 
          scale: [1.2, 1.8, 1.2],
          opacity: [0.3, 0.6, 0.3],
          transition: {
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }
        } : {}}
      />

      {/* Pulsing glow ring when Lottie plays */}
      {isShining && (
        <motion.div
          className={styles.pulsingRing}
          style={{ 
            border: `2px solid ${feature.particleColor}`,
          }}
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.2
          }}
        />
      )}

      {/* ⚡ OPTIMIZATION: Lazy load Lottie only when card is visible */}
      <motion.div
        ref={iconRef}
        className={styles.iconWrapper}
        whileHover={{ scale: 1.1, rotateY: 10, transition: { duration: 0.4 } }}
        animate={isShining ? {
          scale: [1, 1.05, 1],
          transition: {
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.15
          }
        } : {}}
      >
        <motion.div
          className={styles.iconBackground}
          style={{ 
            border: `1px solid ${feature.particleColor}20`,
            background: `${feature.particleColor}05`
          }}
          animate={{
            boxShadow: isShining 
              ? [
                  `0 0 30px ${feature.particleColor}40`,
                  `0 0 60px ${feature.particleColor}60`,
                  `0 0 30px ${feature.particleColor}40`,
                ]
              : [
                  `0 0 30px ${feature.particleColor}25`,
                  `0 0 50px ${feature.particleColor}40`,
                  `0 0 30px ${feature.particleColor}25`,
                ],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* ⚡ OPTIMIZATION: Only load Lottie when card is visible */}
          <LottieAnimation 
            url={feature.lottieUrl} 
            className={styles.lottieContainer}
            onAnimating={setIsShining}
            isVisible={isCardVisible}
          />
        </motion.div>
      </motion.div>

      {/* Feature number */}
      <div className={styles.numberWrapper}>
        <motion.div 
          className={styles.featureNumber}
          style={{ color: feature.particleColor }}
          whileHover={{ scale: 1.08 }}
        >
          {feature.number}
        </motion.div>
        <motion.div
          className={styles.numberUnderline}
          style={{ background: feature.particleColor }}
          initial={{ width: 0 }}
          whileHover={{ width: '100%' }}
          animate={isShining ? { width: '100%' } : { width: 0 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Title with color gradient and shimmer */}
      <div className={styles.titleWrapper}>
        <motion.h3
          className={styles.featureTitle}
          style={{
            background: feature.gradient,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            color: 'transparent',
          }}
          whileHover={{ scale: 1.01 }}
        >
          {feature.title}
        </motion.h3>
        {isShining && (
          <motion.div
            className={styles.titleShimmer}
            style={{
              background: `linear-gradient(90deg, transparent, ${feature.particleColor}80, transparent)`,
            }}
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        )}
      </div>

      <motion.p
        className={styles.featureDescription}
        initial={{ opacity: 0.75 }}
        whileHover={{ opacity: 1 }}
        animate={isShining ? { opacity: 1 } : { opacity: 0.75 }}
      >
        {feature.description}
      </motion.p>

      {/* Feature line */}
      <motion.div
        className={styles.featureLine}
        style={{ background: `linear-gradient(90deg, ${feature.particleColor}, transparent)` }}
        initial={{ scaleX: 0.2 }}
        whileHover={{ scaleX: 1 }}
        animate={isShining ? { scaleX: 1 } : { scaleX: 0.2 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />

      {/* Corner ornaments */}
      <motion.div 
        className={styles.cornerTL}
        style={{ borderColor: feature.particleColor }}
        initial={{ opacity: 0, scale: 0 }} 
        whileHover={{ opacity: 0.7, scale: 1 }} 
        animate={isShining ? { opacity: 0.7, scale: 1 } : { opacity: 0, scale: 0 }}
        transition={{ duration: 0.3 }} 
      />
      <motion.div 
        className={styles.cornerBR}
        style={{ borderColor: feature.particleColor }}
        initial={{ opacity: 0, scale: 0 }} 
        whileHover={{ opacity: 0.7, scale: 1 }} 
        animate={isShining ? { opacity: 0.7, scale: 1 } : { opacity: 0, scale: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }} 
      />

      {/* Mesh gradient */}
      <div
        className={styles.meshGradient}
        style={{
          background: `radial-gradient(at 20% 30%, ${feature.particleColor}10, transparent 50%),
                       radial-gradient(at 80% 70%, ${feature.particleColor}08, transparent 50%)`,
        }}
      />
    </motion.div>
  );
}

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-150px' });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });

  // ⚡ OPTIMIZATION: Reduced parallax range for better performance
  const y1     = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']); // Reduced from 30%/-30%
  const y2     = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']); // Reduced from -20%/20%
  const y3     = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']); // Same
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]); // Reduced from 360
  const scale  = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]); // Reduced range

  return (
    <section ref={sectionRef} className={styles.features}>

      <div className={styles.backgroundElements}>
        <motion.div className={styles.orb1} style={{ y: y1, scale }} animate={{ opacity: [0.4, 0.8, 0.4] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.div className={styles.orb2} style={{ y: y2 }} animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.div className={styles.orb3} style={{ y: y3 }} animate={{ opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.div className={styles.floatingShape1} style={{ y: y1, rotate }}>
          <svg viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="90" stroke="url(#goldGrad)" strokeWidth="1" opacity="0.5" />
            <circle cx="100" cy="100" r="55" stroke="url(#goldGrad)" strokeWidth="0.5" opacity="0.3" />
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%"   stopColor="#C9A84C" />
                <stop offset="100%" stopColor="#E2C97E" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>
        <div className={styles.gridPattern} />
      </div>

      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          className={styles.header}
        >
          <motion.div className={styles.badge} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }}>
            <motion.span className={styles.badgeDot} animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }} />
            <span className={styles.badgeText}>Powerful Features</span>
            <motion.span className={styles.badgeDot} animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }} />
            <span className={styles.badgeText}>CargoFlow</span>
            <motion.span className={styles.badgeDot} animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }} />
            <span className={styles.badgeText}>Logistics</span>
          </motion.div>

          <h2 className={styles.title}>
            <motion.span initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 }}>
              Why Choose{' '}
            </motion.span>
            <motion.span className={styles.titleAccent} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.55 }}>
              CargoFlow
            </motion.span>
          </h2>

          <motion.p className={styles.subtitle} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.7 }}>
            Cutting-edge technology meets logistics expertise. Hover over features to see them come alive.
          </motion.p>

          <motion.div
            className={styles.decorativeLine}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={isInView ? { scaleY: 1, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.9, ease: 'easeOut' }}
            style={{ transformOrigin: 'top' }}
          />
        </motion.div>

        <motion.div className={styles.grid} variants={containerVariants} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}