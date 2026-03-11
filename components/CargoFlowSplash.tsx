'use client';

import React, { useRef, useEffect, useMemo, Suspense, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import styles from './CargoFlowSplash.module.css';

// ⚡ OPTIMIZED: Reduced from 5000 to 1500 particles (70% reduction)
function StarField({ count = 1500 }: { count?: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const temp: Array<{
      position: THREE.Vector3;
      scale: number;
      speed: number;
    }> = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 120,
          (Math.random() - 0.5) * 120,
          (Math.random() - 0.5) * 120
        ),
        scale: Math.random() * 0.8 + 0.2,
        speed: Math.random() * 0.015 + 0.003,
      });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;

    particles.forEach((particle, i) => {
      const angle = state.clock.elapsedTime * particle.speed;
      const radius = Math.sqrt(particle.position.x ** 2 + particle.position.z ** 2);

      particle.position.x = Math.cos(angle) * radius;
      particle.position.z = Math.sin(angle) * radius;

      const pulse = Math.sin(state.clock.elapsedTime * 2.5 + i * 0.08) * 0.3 + 1;

      dummy.position.copy(particle.position);
      dummy.scale.setScalar(particle.scale * pulse);
      dummy.updateMatrix();

      mesh.current!.setMatrixAt(i, dummy.matrix);
    });

    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.15, 8, 8]} />
      <meshBasicMaterial color="#ffffff" />
    </instancedMesh>
  );
}

// ⚡ OPTIMIZED: Reduced sphere segments from 64 to 32 (75% fewer polygons)
function OrbitingPlanet({
  orbitRadius,
  orbitSpeed,
  planetSize,
  planetColor,
  startAngle = 0,
  hasRings = false,
  ringColor = '#a78bfa',
}: {
  orbitRadius: number;
  orbitSpeed: number;
  planetSize: number;
  planetColor: string;
  startAngle?: number;
  hasRings?: boolean;
  ringColor?: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const planetRef = useRef<THREE.Mesh>(null);

  // ⚡ OPTIMIZED: Reduced texture size from 512 to 256 (4x less memory)
  const planetTexture = useMemo(() => {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const imageData = ctx.createImageData(size, size);
    const data = imageData.data;

    const baseColor = new THREE.Color(planetColor);

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const i = (y * size + x) * 4;
        
        const noise1 = Math.sin(x * 0.05) * Math.cos(y * 0.05);
        const noise2 = Math.sin(x * 0.1) * Math.cos(y * 0.1) * 0.5;
        const noise3 = Math.random() * 0.3;
        const combined = (noise1 + noise2 + noise3) * 0.5 + 0.5;
        
        const variation = combined * 0.6 + 0.4;
        
        data[i] = baseColor.r * 255 * variation;
        data[i + 1] = baseColor.g * 255 * variation;
        data[i + 2] = baseColor.b * 255 * variation;
        data[i + 3] = 255;
      }
    }

    ctx.putImageData(imageData, 0, 0);
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
  }, [planetColor]);

  useFrame((state) => {
    if (!groupRef.current) return;

    // ORBIT AROUND CENTER (NOT affected by mouse)
    const angle = state.clock.elapsedTime * orbitSpeed + startAngle;
    groupRef.current.position.x = Math.cos(angle) * orbitRadius;
    groupRef.current.position.z = Math.sin(angle) * orbitRadius;
    
    // Gentle floating
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5 + startAngle) * 2;

    // Rotate planet on its axis
    if (planetRef.current) {
      planetRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={planetRef}>
        {/* ⚡ OPTIMIZED: Reduced from 64 to 32 segments */}
        <sphereGeometry args={[planetSize, 32, 32]} />
        <meshStandardMaterial
          map={planetTexture}
          roughness={0.6}
          metalness={0.2}
          emissive={planetColor}
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Atmosphere */}
      <mesh scale={1.15}>
        {/* ⚡ OPTIMIZED: Reduced from 32 to 16 segments */}
        <sphereGeometry args={[planetSize, 16, 16]} />
        <meshBasicMaterial
          color={planetColor}
          transparent
          opacity={0.2}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Optional rings */}
      {hasRings && (
        <>
          <mesh rotation={[Math.PI / 2.2, 0, 0]}>
            {/* ⚡ OPTIMIZED: Reduced from 64 to 32 segments */}
            <ringGeometry args={[planetSize * 1.4, planetSize * 1.8, 32]} />
            <meshBasicMaterial
              color={ringColor}
              transparent
              opacity={0.7}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2.2, 0, 0]}>
            {/* ⚡ OPTIMIZED: Reduced from 64 to 32 segments */}
            <ringGeometry args={[planetSize * 1.9, planetSize * 2.1, 32]} />
            <meshBasicMaterial
              color={new THREE.Color(ringColor).offsetHSL(0.1, 0, 0)}
              transparent
              opacity={0.4}
              side={THREE.DoubleSide}
            />
          </mesh>
        </>
      )}
    </group>
  );
}

// ⚡ OPTIMIZED: Hero Planet - reduced quality for better performance
function HeroPlanet({ mousePos }: { mousePos: { x: number; y: number } }) {
  const planetRef = useRef<THREE.Group>(null);
  const planetMeshRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  
  // Smooth mouse position with lerp
  const smoothMousePos = useRef({ x: 0, y: 0 });

  // ⚡ OPTIMIZED: Reduced texture size from 1024 to 512 (4x less memory)
  const planetTexture = useMemo(() => {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const imageData = ctx.createImageData(size, size);
    const data = imageData.data;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const i = (y * size + x) * 4;
        
        const noise1 = Math.sin(x * 0.03) * Math.cos(y * 0.03);
        const noise2 = Math.sin(x * 0.08) * Math.cos(y * 0.08) * 0.5;
        const noise3 = Math.random() * 0.3;
        const combined = (noise1 + noise2 + noise3) * 0.5 + 0.5;
        
        const isOcean = combined < 0.45;
        const baseColor = isOcean 
          ? new THREE.Color(0.1, 0.3, 0.7) 
          : new THREE.Color(0.2, 0.5, 0.2);
        
        const variation = combined * 0.6 + 0.4;
        
        data[i] = baseColor.r * 255 * variation;
        data[i + 1] = baseColor.g * 255 * variation;
        data[i + 2] = baseColor.b * 255 * variation;
        data[i + 3] = 255;
      }
    }

    ctx.putImageData(imageData, 0, 0);
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
  }, []);

  // ⚡ OPTIMIZED: Reduced clouds texture size from 1024 to 512
  const cloudsTexture = useMemo(() => {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const imageData = ctx.createImageData(size, size);
    const data = imageData.data;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const i = (y * size + x) * 4;
        
        const noise1 = Math.sin(x * 0.05) * Math.cos(y * 0.05);
        const noise2 = Math.random();
        const combined = (noise1 + noise2) * 0.5;
        
        const alpha = combined > 0.5 ? (combined - 0.5) * 4 * 255 : 0;
        
        data[i] = 255;
        data[i + 1] = 255;
        data[i + 2] = 255;
        data[i + 3] = alpha;
      }
    }

    ctx.putImageData(imageData, 0, 0);
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
  }, []);

  useFrame((state) => {
    if (!planetRef.current) return;

    // SMOOTH LERP for mouse movement
    smoothMousePos.current.x += (mousePos.x * 8 - smoothMousePos.current.x) * 0.02;
    smoothMousePos.current.y += (mousePos.y * 5 - smoothMousePos.current.y) * 0.02;
    
    planetRef.current.position.x = smoothMousePos.current.x;
    planetRef.current.position.y = smoothMousePos.current.y;
    
    // Gentle floating animation
    planetRef.current.position.y += Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
    
    // Rotate planet
    if (planetMeshRef.current) {
      planetMeshRef.current.rotation.y += 0.008;
    }
    
    // Rotate clouds slower
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += 0.012;
    }
    
    // Rotate atmosphere
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y += 0.005;
    }
    
    // Rotate rings
    if (ringRef.current) {
      ringRef.current.rotation.z += 0.004;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z += 0.003;
    }

    // Subtle tilt based on mouse
    planetRef.current.rotation.x = smoothMousePos.current.y * 0.15;
    planetRef.current.rotation.y = smoothMousePos.current.x * 0.1;
  });

  return (
    <group ref={planetRef} position={[0, 0, -8]}>
      {/* Main Planet */}
      <mesh ref={planetMeshRef}>
        {/* ⚡ OPTIMIZED: Reduced from 128 to 64 segments (75% fewer polygons) */}
        <sphereGeometry args={[6, 64, 64]} />
        <meshStandardMaterial
          map={planetTexture}
          roughness={0.55}
          metalness={0.25}
          emissive="#1e3a8a"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Clouds Layer */}
      <mesh ref={cloudsRef} scale={1.01}>
        {/* ⚡ OPTIMIZED: Reduced from 64 to 32 segments */}
        <sphereGeometry args={[6, 32, 32]} />
        <meshStandardMaterial
          map={cloudsTexture}
          transparent
          opacity={0.6}
          depthWrite={false}
          roughness={1}
        />
      </mesh>

      {/* Atmosphere Glow */}
      <mesh ref={atmosphereRef} scale={1.15}>
        {/* ⚡ OPTIMIZED: Reduced from 64 to 32 segments */}
        <sphereGeometry args={[6, 32, 32]} />
        <meshBasicMaterial
          color="#60a5fa"
          transparent
          opacity={0.25}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Second atmosphere layer */}
      <mesh scale={1.25}>
        {/* ⚡ OPTIMIZED: Reduced from 32 to 16 segments */}
        <sphereGeometry args={[6, 16, 16]} />
        <meshBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Main Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0, 0]}>
        {/* ⚡ OPTIMIZED: Reduced from 128 to 64 segments */}
        <ringGeometry args={[8, 11, 64]} />
        <meshBasicMaterial
          color="#a78bfa"
          transparent
          opacity={0.75}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Secondary Ring */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 2.2, 0, 0]}>
        {/* ⚡ OPTIMIZED: Reduced from 128 to 64 segments */}
        <ringGeometry args={[11.5, 13, 64]} />
        <meshBasicMaterial
          color="#ec4899"
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Accent Ring */}
      <mesh rotation={[Math.PI / 2.2, 0, 0]}>
        {/* ⚡ OPTIMIZED: Reduced from 128 to 64 segments */}
        <ringGeometry args={[13.5, 14, 64]} />
        <meshBasicMaterial
          color="#f59e0b"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Small moon */}
      <mesh position={[-10, 2, 2]}>
        {/* ⚡ OPTIMIZED: Reduced from 32 to 16 segments */}
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial
          color="#94a3b8"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* Second moon */}
      <mesh position={[8, -3, 3]}>
        {/* ⚡ OPTIMIZED: Reduced from 32 to 16 segments */}
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial
          color="#cbd5e1"
          roughness={0.7}
          metalness={0.2}
        />
      </mesh>
    </group>
  );
}

// Orbiting Planet System (NOT affected by mouse)
function OrbitingPlanetSystem() {
  return (
    <group>
      {/* Red Mars-like planet - close orbit */}
      <OrbitingPlanet
        orbitRadius={20}
        orbitSpeed={0.15}
        planetSize={2.2}
        planetColor="#dc2626"
        startAngle={0}
      />

      {/* Orange Saturn-like planet - medium orbit with rings */}
      <OrbitingPlanet
        orbitRadius={28}
        orbitSpeed={0.08}
        planetSize={3.5}
        planetColor="#f59e0b"
        startAngle={Math.PI / 2}
        hasRings={true}
        ringColor="#d4af37"
      />

      {/* Cyan ice planet - far orbit */}
      <OrbitingPlanet
        orbitRadius={35}
        orbitSpeed={0.12}
        planetSize={2.8}
        planetColor="#06b6d4"
        startAngle={Math.PI}
      />

      {/* Purple gas giant - medium-far orbit with rings */}
      <OrbitingPlanet
        orbitRadius={32}
        orbitSpeed={0.06}
        planetSize={3.2}
        planetColor="#a855f7"
        startAngle={Math.PI * 1.5}
        hasRings={true}
        ringColor="#c084fc"
      />

      {/* Green Earth-like planet - close-medium orbit */}
      <OrbitingPlanet
        orbitRadius={24}
        orbitSpeed={0.11}
        planetSize={2.5}
        planetColor="#10b981"
        startAngle={Math.PI * 0.7}
      />
    </group>
  );
}

// ⚡ OPTIMIZED: Reduced nebula cloud count from 6 to 4
function SubtleNebula() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {[...Array(4)].map((_, i) => {
        const angle = (i / 4) * Math.PI * 2;
        const radius = 25 + Math.random() * 5;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              (Math.random() - 0.5) * 6,
              Math.sin(angle) * radius - 15
            ]}
          >
            <sphereGeometry args={[3 + Math.random() * 2, 16, 16]} />
            <meshBasicMaterial
              color={new THREE.Color().setHSL(0.6 + Math.random() * 0.2, 0.7, 0.4)}
              transparent
              opacity={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// Energy rings around hero planet
function EnergyRings() {
  const ringsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ringsRef.current) {
      ringsRef.current.rotation.z = state.clock.elapsedTime * 0.3;
      ringsRef.current.children.forEach((child, i) => {
        const scale = 1 + Math.sin(state.clock.elapsedTime * 1.5 + i * 0.8) * 0.15;
        child.scale.setScalar(scale);
      });
    }
  });

  return (
    <group ref={ringsRef} position={[0, 0, -8]}>
      {[...Array(3)].map((_, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          {/* ⚡ OPTIMIZED: Reduced from 100 to 64 segments */}
          <torusGeometry args={[16 + i * 2, 0.08, 16, 64]} />
          <meshBasicMaterial
            color={i === 0 ? '#60a5fa' : i === 1 ? '#a78bfa' : '#ec4899'}
            transparent
            opacity={0.4 - i * 0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

// Scene
function Scene({ mousePos }: { mousePos: { x: number; y: number } }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[15, 15, 10]} intensity={2.5} color="#ffffff" />
      <pointLight position={[25, 15, 20]} intensity={4} color="#60a5fa" />
      <pointLight position={[-25, -15, 20]} intensity={3} color="#a78bfa" />
      <pointLight position={[0, 0, 15]} intensity={2.5} color="#ec4899" />
      
      {/* ⚡ OPTIMIZED: Reduced from 5000 to 1500 particles */}
      <StarField count={1500} />
      
      {/* Orbiting planets - NOT affected by mouse */}
      <OrbitingPlanetSystem />
      
      {/* Hero planet - ONLY this one affected by mouse */}
      <HeroPlanet mousePos={mousePos} />
      <EnergyRings />
    </>
  );
}

export interface CargoFlowSplashProps {
  onComplete?: () => void;
  duration?: number;
}

export default function CargoFlowSplash({
  onComplete,
  duration = 6000,
}: CargoFlowSplashProps) {
  const [show, setShow] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setShow(true);
    if (onComplete) {
      const timer = setTimeout(onComplete, duration);
      return () => clearTimeout(timer);
    }
  }, [onComplete, duration]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className={styles.hero}>
      <div className={styles.canvas}>
        <Canvas
          camera={{ position: [0, 0, 30], fov: 70 }}
          gl={{ alpha: true, antialias: true }}
          dpr={[1, 2]}
        >
          <Suspense fallback={null}>
            <Scene mousePos={mousePos} />
            <EffectComposer>
              {/* ⚡ OPTIMIZED: Reduced bloom intensity and radius slightly */}
              <Bloom
                luminanceThreshold={0.2}
                luminanceSmoothing={0.9}
                intensity={2.5}
                radius={0.8}
              />
            </EffectComposer>
          </Suspense>
        </Canvas>
      </div>

      <div className={styles.gradientOverlay} />

      <div className={`${styles.content} ${show ? styles.contentShow : ''}`}>
        <div className={styles.titleWrapper}>
          <div className={styles.title}>
            {'CARGO'.split('').map((char, i) => {
              const distance = Math.abs(mousePos.x - (i - 2) * 0.3);
              const distanceY = Math.abs(mousePos.y);
              const scale = 1 + (1 - Math.min(distance, 1)) * 0.2;
              const skew = mousePos.x * 5 * (1 - distance);
              const rotateX = mousePos.y * 10 * (1 - distanceY);

              return (
                <span
                  key={i}
                  className={styles.letter}
                  style={{
                    animationDelay: `${i * 0.1}s`,
                    transform: `scale(${scale}) skewX(${skew}deg) rotateX(${rotateX}deg)`,
                    textShadow: `${mousePos.x * 10}px ${mousePos.y * 10}px 40px rgba(96, 165, 250, ${
                      0.6 * (1 - distance)
                    })`,
                  }}
                >
                  {char}
                </span>
              );
            })}
          </div>
          <div className={styles.titleGlow}>CARGO</div>
        </div>

        <div className={styles.subtitleWrapper}>
          <div className={styles.subtitle}>
            {'FLOW'.split('').map((char, i) => {
              const distance = Math.abs(mousePos.x - (i - 1.5) * 0.4);
              const distanceY = Math.abs(mousePos.y);
              const scale = 1 + (1 - Math.min(distance, 1)) * 0.25;
              const skew = -mousePos.x * 8 * (1 - distance);
              const rotateY = mousePos.x * 15 * (1 - distance);

              return (
                <span
                  key={i}
                  className={styles.letter}
                  style={{
                    animationDelay: `${0.5 + i * 0.1}s`,
                    transform: `scale(${scale}) skewY(${skew}deg) rotateY(${rotateY}deg)`,
                    filter: `hue-rotate(${mousePos.x * 30}deg) brightness(${
                      1 + (1 - distance) * 0.2
                    })`,
                    textShadow: `${mousePos.x * 10}px ${mousePos.y * 10}px 40px rgba(96, 165, 250, ${Math.max(0, 0.6 * (1 - distance))})`
                  }}
                >
                  {char}
                </span>
              );
            })}
          </div>
          <div className={styles.subtitleGlow}>FLOW</div>
        </div>

        <div className={styles.tagline}>LOGISTICS REIMAGINED</div>

        <div className={styles.loadingContainer}>
          <div className={styles.loadingBar} />
          <div className={styles.loadingGlow} />
        </div>

        <div className={styles.particles}>
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className={styles.particle}
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}