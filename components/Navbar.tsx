'use client';

import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Determine which section is currently in view
      const sections = ['home', 'features', 'services', 'tracking', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Small offset to ensure content is fully visible (just enough to clear the circle button)
      const offset = 20;
      const elementPosition = element.offsetTop - offset;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      
      // Close navbar after clicking
      setIsExpanded(false);
    }
  };

  const toggleNavbar = () => {
    setIsExpanded(!isExpanded);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'features', label: 'Features' },
    { id: 'services', label: 'Services' },
    { id: 'tracking', label: 'Tracking' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <>
      {/* Backdrop when expanded */}
      {isExpanded && (
        <div 
          className={styles.backdrop} 
          onClick={() => setIsExpanded(false)}
        />
      )}

      {/* Hamburger Button - Always visible */}
      <button 
        className={`${styles.hamburger} ${isScrolled ? styles.scrolled : ''}`}
        onClick={toggleNavbar}
        aria-label="Toggle navigation menu"
      >
        <span className={`${styles.hamburgerIcon} ${isExpanded ? styles.open : ''}`}>
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>

      {/* Expandable Navbar */}
      <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''} ${isExpanded ? styles.expanded : ''}`}>
        <div className={styles.container}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🚢</span>
            <span className={styles.logoText}>CargoFlow</span>
          </div>

          <ul className={styles.navLinks}>
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`${styles.navLink} ${activeSection === item.id ? styles.active : ''}`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <button className={styles.ctaButton} onClick={() => scrollToSection('contact')}>
            Get Started
          </button>
        </div>
      </nav>
    </>
  );
}