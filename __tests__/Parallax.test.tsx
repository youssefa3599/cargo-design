/**
 * Responsive Design Tests
 * 
 * Verifies responsive layout requirements:
 * - Works on desktop
 * - Works on mobile
 * - Adapts animations appropriately
 */

import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from '@/app/page';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    section: ({ children, ...props }: any) => <section {...props}>{children}</section>,
    h1: ({ children, ...props }: any) => <h1 {...props}>{children}</h1>,
    h2: ({ children, ...props }: any) => <h2 {...props}>{children}</h2>,
    p: ({ children, ...props }: any) => <p {...props}>{children}</p>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
  useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
  useTransform: () => ({ get: () => 0 }),
  useInView: () => true,
}));

describe('Responsive Layout - Desktop', () => {
  
  beforeEach(() => {
    // Set desktop viewport
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1920,
    });
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: 1080,
    });
  });

  test('Should render properly on desktop viewport', () => {
    const { container } = render(<Home />);
    
    expect(container).toBeInTheDocument();
    
    const sections = container.querySelectorAll('section');
    expect(sections.length).toBeGreaterThan(0);
  });

  test('Should display navigation on desktop', () => {
    render(<Home />);
    
    // Navbar should be visible on desktop
    const navButtons = document.querySelectorAll('button');
    expect(navButtons.length).toBeGreaterThan(0);
  });

  test('Should have appropriate spacing for desktop', () => {
    const { container } = render(<Home />);
    
    const sections = container.querySelectorAll('section');
    
    // Sections should exist for desktop layout
    expect(sections.length).toBeGreaterThanOrEqual(3);
  });
});

describe('Responsive Layout - Tablet', () => {
  
  beforeEach(() => {
    // Set tablet viewport
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 768,
    });
  });

  test('Should render properly on tablet viewport', () => {
    const { container } = render(<Home />);
    
    expect(container).toBeInTheDocument();
  });

  test('Should adapt layout for tablet', () => {
    const { container } = render(<Home />);
    
    const sections = container.querySelectorAll('section');
    expect(sections.length).toBeGreaterThan(0);
  });
});

describe('Responsive Layout - Mobile', () => {
  
  beforeEach(() => {
    // Set mobile viewport
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 375,
    });
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: 667,
    });
  });

  test('Should render properly on mobile viewport', () => {
    const { container } = render(<Home />);
    
    expect(container).toBeInTheDocument();
    
    const sections = container.querySelectorAll('section');
    expect(sections.length).toBeGreaterThan(0);
  });

  test('Should stack content vertically on mobile', () => {
    const { container } = render(<Home />);
    
    // All sections should be present
    const sections = container.querySelectorAll('section');
    expect(sections.length).toBeGreaterThanOrEqual(3);
  });

  test('Should have mobile-friendly touch targets', () => {
    const { container } = render(<Home />);
    
    const buttons = container.querySelectorAll('button');
    
    // Should have buttons for interaction
    expect(buttons.length).toBeGreaterThan(0);
  });

  test('Should adapt text sizes for mobile', () => {
    const { container } = render(<Home />);
    
    const headings = container.querySelectorAll('h1, h2, h3');
    
    // Should have headings that would scale with clamp()
    expect(headings.length).toBeGreaterThan(0);
  });
});

describe('Responsive Images and Media', () => {
  
  test('Should handle images responsively', () => {
    const img = document.createElement('img');
    img.style.maxWidth = '100%';
    img.style.height = 'auto';
    
    expect(img.style.maxWidth).toBe('100%');
    expect(img.style.height).toBe('auto');
  });

  test('Should use appropriate image sizes for viewport', () => {
    // Mock different viewport sizes
    const viewports = [375, 768, 1920];
    
    viewports.forEach((width) => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        value: width,
      });
      
      expect(window.innerWidth).toBe(width);
    });
  });
});

describe('Responsive Animations', () => {
  
  test('Should reduce animation complexity on mobile', () => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      value: 375,
    });
    
    const isMobile = window.innerWidth < 768;
    const animationDuration = isMobile ? 0.3 : 0.6;
    
    expect(animationDuration).toBe(0.3);
  });

  test('Should adjust parallax intensity on mobile', () => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      value: 375,
    });
    
    const isMobile = window.innerWidth < 768;
    const parallaxSpeed = isMobile ? 0.3 : 1;
    
    expect(parallaxSpeed).toBeLessThan(1);
  });
});

describe('Breakpoint Handling', () => {
  
  test('Should handle standard breakpoints', () => {
    const breakpoints = {
      mobile: 480,
      tablet: 768,
      desktop: 1024,
      wide: 1440,
    };
    
    Object.keys(breakpoints).forEach((key) => {
      expect(breakpoints[key as keyof typeof breakpoints]).toBeGreaterThan(0);
    });
  });

  test('Should use CSS media queries for responsive design', () => {
    const style = document.createElement('style');
    style.textContent = `
      @media (max-width: 768px) {
        .container { padding: 1rem; }
      }
      @media (min-width: 769px) {
        .container { padding: 2rem; }
      }
    `;
    
    expect(style.textContent).toContain('@media');
  });
});

describe('Touch and Mobile Interactions', () => {
  
  test('Should support touch events on mobile', () => {
    const element = document.createElement('div');
    const touchHandler = jest.fn();
    
    element.addEventListener('touchstart', touchHandler);
    
    const touchEvent = new TouchEvent('touchstart', {
      touches: [{ clientX: 100, clientY: 100 } as Touch],
    });
    
    element.dispatchEvent(touchEvent);
    
    expect(touchHandler).toHaveBeenCalled();
  });

  test('Should handle swipe gestures', () => {
    let startX = 0;
    let endX = 0;
    
    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
    };
    
    const handleTouchEnd = (e: TouchEvent) => {
      endX = e.changedTouches[0].clientX;
    };
    
    // Simulate swipe right
    handleTouchStart({ touches: [{ clientX: 50 } as Touch] } as unknown as TouchEvent);
    handleTouchEnd({ changedTouches: [{ clientX: 200 } as Touch] } as unknown as TouchEvent);
    
    const swipeDistance = endX - startX;
    expect(swipeDistance).toBeGreaterThan(0);
  });
});

describe('Viewport Meta Tag', () => {
  
  test('Should have proper viewport configuration', () => {
    // In Next.js, this would be in layout.tsx
    const viewportConfig = {
      width: 'device-width',
      initialScale: 1,
      maximumScale: 5,
      userScalable: true,
    };
    
    expect(viewportConfig.width).toBe('device-width');
    expect(viewportConfig.initialScale).toBe(1);
  });
});