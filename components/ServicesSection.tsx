'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import Image from 'next/image';
import styles from './StatsSection.module.css';

interface StatCounterProps {
  end: number;
  suffix?: string;
  label: string;
  duration?: number;
}

function StatCounter({ end, suffix = "", label, duration = 2000 }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, end, duration]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={styles.statItem}
    >
      <div className={styles.statNumber}>
        {count.toLocaleString()}{suffix}
      </div>
      <div className={styles.statLabel}>{label}</div>
    </motion.div>
  );
}

function SquareWithOffset({
  index,
  parentIndex,
}: {
  index: number;
  parentIndex: number;
}) {
  const image = images[index];
  const firstSquareOffset = useMotionValue(0);

  useEffect(() => {
    const controls = animate(firstSquareOffset, 1, {
      repeat: Infinity,
      repeatType: "loop",
      repeatDelay: 1,
      ease: [0.42, 0, 0.58, 1],
      duration: 7,
    });
    return () => controls.stop();
  }, [firstSquareOffset]);

  const x = useTransform(firstSquareOffset, (offset) => {
    const firstAngle = ((getPathOffset(index) + offset) % 1) * Math.PI * 2;
    const lastAngle = ((getPathOffset(parentIndex) + offset) % 1) * Math.PI * 2;
    return Math.cos(firstAngle) * 240 - Math.cos(lastAngle) * 240;
  });

  const y = useTransform(firstSquareOffset, (offset) => {
    const firstAngle = ((getPathOffset(index) + offset) % 1) * Math.PI * 2;
    const lastAngle = ((getPathOffset(parentIndex) + offset) % 1) * Math.PI * 2;
    return Math.sin(firstAngle) * 240 - Math.sin(lastAngle) * 240;
  });

  return (
    <motion.div
      style={{ 
        x, 
        y,
        position: 'absolute',
        inset: 0,
        borderRadius: '0.75rem',
        overflow: 'clip'
      }}
    >
      <Image
        src={image}
        alt={`Square ${index}`}
        fill
        sizes="200px"
        priority
        style={{ objectFit: 'cover' }}
        draggable={false}
      />
    </motion.div>
  );
}

function Square({
  index,
  children,
}: {
  index: number;
  children?: React.ReactNode;
}) {
  const image = images[index];
  const pathOffset = useMotionValue(getPathOffset(index));

  useEffect(() => {
    const controls = animate(pathOffset, pathOffset.get() + 1, {
      repeat: Infinity,
      repeatType: "loop",
      repeatDelay: 1,
      ease: [0.42, 0, 0.58, 1],
      duration: 7,
    });
    return () => controls.stop();
  }, [pathOffset]);

  const x = useTransform(pathOffset, (offset) => {
    const angle = (offset % 1) * Math.PI * 2;
    return Math.cos(angle) * 240;
  });

  const y = useTransform(pathOffset, (offset) => {
    const angle = (offset % 1) * Math.PI * 2;
    return Math.sin(angle) * 240;
  });

  return (
    <motion.div
      key={index}
      style={{
        position: 'absolute',
        width: 200,
        height: 200,
        left: "calc(50% - 100px)",
        top: "calc(50% - 100px)",
        borderRadius: '0.75rem',
        overflow: 'clip',
        x,
        y,
      }}
      initial={{
        opacity: 0,
        scale: 0.9,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        opacity: {
          duration: 1,
          delay: index * 0.12 + 0.35,
          ease: "easeOut",
        },
        scale: {
          duration: 1,
          delay: index * 0.12 + 0.35,
          ease: "easeOut",
        },
      }}
    >
      <Image
        src={image}
        alt={`Square ${index}`}
        fill
        sizes="200px"
        priority
        style={{ objectFit: 'cover' }}
        draggable={false}
      />
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '0.75rem',
          overflow: 'clip'
        }}
        initial={{
          scale: 1.1,
        }}
        animate={{
          scale: 1,
        }}
        transition={{
          duration: 1,
          delay: index * 0.12 + 0.35,
          ease: "easeOut",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function LoopingImages() {
  const lastIndex = images.length - 1;

  return (
    <div className={styles.loopingImagesWrapper}>
      {Array.from({ length: images.length }).map((_, index) =>
        index === lastIndex ? null : <Square index={index} key={index} />
      )}
      <Square index={lastIndex}>
        <SquareWithOffset index={0} parentIndex={lastIndex} />
      </Square>
    </div>
  );
}

function getPathOffset(index: number) {
  return index / 8;
}

// 8 unique shipping/logistics themed images from Unsplash
const images = [
  "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=870&auto=format&fit=crop", // Cargo ship
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=870&auto=format&fit=crop", // Warehouse
  "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=870&auto=format&fit=crop", // Airplane cargo
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=870&auto=format&fit=crop", // Delivery truck
  "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=870&auto=format&fit=crop", // Shipping containers
  "https://images.unsplash.com/photo-1605732562742-3023a888e56e?q=80&w=870&auto=format&fit=crop", // Forklift
   "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=870&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=870&auto=format&fit=crop", // Global shipping
];

export default function StatsSection() {
  return (
    <section className={styles.stats}>
      <div className={styles.container}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={styles.header}
        >
          <h2 className={styles.title}>Trusted Worldwide</h2>
          <p className={styles.subtitle}>
            Numbers that speak for themselves
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className={styles.twoColumnLayout}>
          {/* Left: Looping Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className={styles.leftColumn}
          >
            <LoopingImages />
          </motion.div>

          {/* Right: Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className={styles.rightColumn}
          >
            <StatCounter end={50000} suffix="+" label="Active Shipments" />
            <StatCounter end={150} suffix="+" label="Countries Covered" />
            <StatCounter end={99} suffix="%" label="On-Time Delivery" />
            <StatCounter end={24} suffix="/7" label="Customer Support" />
          </motion.div>
        </div>

        {/* Optional: Additional content below */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className={styles.additionalContent}
        >
          <p className={styles.additionalText}>
            Join thousands of satisfied customers who trust us with their shipping needs. 
            Our global network and dedicated team ensure your packages arrive safely and on time, every time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}