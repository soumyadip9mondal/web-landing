import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import FloatingElement from './components/FloatingElement';
import ScrollTypewriterSection from './ScrollTypewriterSection';
import StatBentoGrid from './components/StatBentoGrid';
import StagesSection from './components/StagesSection';
import './App.css';

function App() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const [isScrolled, setIsScrolled] = useState(false);
  const [dimensions, setDimensions] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 2;
    const y = (clientY / innerHeight - 0.5) * 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const parallaxX = useTransform(smoothX, [-1, 1], [15, -15]);
  const parallaxY = useTransform(smoothY, [-1, 1], [15, -15]);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth the raw scroll progress to avoid mouse-scroll jumps
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.5,
    restDelta: 0.001
  });

  // Elements move up and out as the user scrolls
  const elementsY = useTransform(smoothScrollProgress, [0, 1], ["0vh", "-120vh"]);
  
  // Card slides up and expands seamlessly with dynamic responsive calculations
  const cardTop = useTransform(smoothScrollProgress, (p) => {
    const isMobile = dimensions.width <= 768;
    const isTablet = dimensions.width <= 992 && dimensions.width > 768;
    
    let startTop = dimensions.height * 0.55;
    if (isMobile) {
      startTop = dimensions.height * 0.65;
    } else if (isTablet) {
      startTop = dimensions.height * 0.6;
    }
    
    const endTop = 0;
    return `${startTop + (endTop - startTop) * p}px`;
  });

  const cardWidth = useTransform(smoothScrollProgress, (p) => {
    const isMobile = dimensions.width <= 768;
    const isTablet = dimensions.width <= 992 && dimensions.width > 768;
    
    let startWidth = dimensions.width * 0.56;
    if (isMobile) {
      startWidth = dimensions.width * 0.85;
    } else if (isTablet) {
      startWidth = dimensions.width * 0.7;
    }
    
    const endWidth = dimensions.width;
    return `${startWidth + (endWidth - startWidth) * p}px`;
  });

  const cardHeight = useTransform(smoothScrollProgress, (p) => {
    const isMobile = dimensions.width <= 768;
    const isTablet = dimensions.width <= 992 && dimensions.width > 768;
    
    let startHeight = dimensions.height * 0.55;
    if (isMobile) {
      startHeight = dimensions.height * 0.45;
    } else if (isTablet) {
      startHeight = dimensions.height * 0.5;
    }
    
    const endHeight = dimensions.height;
    return `${startHeight + (endHeight - startHeight) * p}px`;
  });

  const cardRadius = useTransform(smoothScrollProgress, (p) => {
    const isMobile = dimensions.width <= 768;
    const startRadius = isMobile ? 16 : dimensions.width * 0.017;
    const currentRadius = Math.max(0, startRadius * (1 - p));
    return `${currentRadius}px`;
  });
  
  // Logo inside the card fades in and scales up during expansion
  const logoOpacity = useTransform(smoothScrollProgress, [0.2, 1], [0, 1]);
  const logoScale = useTransform(smoothScrollProgress, [0.2, 1], [0.5, 2]);

  return (
    <div
      className="app-container"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="grid-overlay"></div>

      {/* Navigation */}
      <nav className="navbar">
        <motion.div
          className={`nav-container ${isScrolled ? 'scrolled' : ''}`}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <a href="#" className="logo">
            <svg width="32" height="16" viewBox="0 0 32 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.5 16C3.80558 16 0 12.4183 0 8C0 3.58172 3.80558 0 8.5 0C11.5369 0 14.1952 1.45561 15.6562 3.63923L16 4.15392L16.3438 3.63923C17.8048 1.45561 20.4631 0 23.5 0C28.1944 0 32 3.58172 32 8C32 12.4183 28.1944 16 23.5 16C20.4631 16 17.8048 14.5444 16.3438 12.3608L16 11.8461L15.6562 12.3608C14.1952 14.5444 11.5369 16 8.5 16ZM8.5 3C5.46243 3 3 5.23858 3 8C3 10.7614 5.46243 13 8.5 13C10.7027 13 12.6074 11.7587 13.4891 9.99264L14.7706 7.42907C14.9213 7.12762 15.2289 6.94056 15.5645 6.94056H16.4355C16.7711 6.94056 17.0787 7.12762 17.2294 7.42907L18.5109 9.99264C19.3926 11.7587 21.2973 13 23.5 13C26.5376 13 29 10.7614 29 8C29 5.23858 26.5376 3 23.5 3C21.2973 3 19.3926 4.24128 18.5109 6.00736L17.2294 8.57093C17.0787 8.87238 16.7711 9.05944 16.4355 9.05944H15.5645C15.2289 9.05944 14.9213 8.87238 14.7706 8.57093L13.4891 6.00736C12.6074 4.24128 10.7027 3 8.5 3Z" fill="white"/>
            </svg>
          </a>
          <div className="nav-links">
            <a href="#">Cases</a>
            <a href="#">Service</a>
            <a href="#">Blog</a>
            <a href="#">About us</a>
          </div>
          <div className="nav-actions">
            <a href="#" className="btn-secondary book-a-call">Book a call</a>
            <a href="#" className="btn-primary">Contact</a>
          </div>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section ref={containerRef} className="hero-scroll-wrapper">
        <div className="hero-sticky-container">
          
          {/* Background parallax elements (scroll up and fade away) */}
          <motion.div style={{ y: elementsY, position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5 }}>
            <motion.div
              className="hero-parallax-container-bg"
              style={{ x: parallaxX, y: parallaxY }}
            >
              {/* SET-3: Blue circle +30% (right, lower) */}
              <FloatingElement
                className="parallax-set-3"
                delay={0.5}
                direction="right"
                floatConfig={{ y: [-12, 12, -12], rotate: [-1, 1, -1] }}
                floatDuration={6}
              >
                <div className="placeholder-box blue-circle">
                  <span>+30%</span>
                  <p>Speed up your<br />productivity</p>
                </div>
              </FloatingElement>
            </motion.div>
          </motion.div>

          {/* Center showreel card */}
          <motion.div
            className="showreel-card"
            style={{
              width: cardWidth,
              height: cardHeight,
              top: cardTop,
              borderRadius: cardRadius,
              left: "50%",
              zIndex: 10
            }}
            initial={{ x: "-50%", y: 60, opacity: 0 }}
            animate={{ x: "-50%", y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Logo inside that fades in */}
            <motion.div style={{ opacity: logoOpacity, scale: logoScale }}>
              <svg width="64" height="32" viewBox="0 0 32 16" fill="white" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.5 16C3.80558 16 0 12.4183 0 8C0 3.58172 3.80558 0 8.5 0C11.5369 0 14.1952 1.45561 15.6562 3.63923L16 4.15392L16.3438 3.63923C17.8048 1.45561 20.4631 0 23.5 0C28.1944 0 32 3.58172 32 8C32 12.4183 28.1944 16 23.5 16C20.4631 16 17.8048 14.5444 16.3438 12.3608L16 11.8461L15.6562 12.3608C14.1952 14.5444 11.5369 16 8.5 16ZM8.5 3C5.46243 3 3 5.23858 3 8C3 10.7614 5.46243 13 8.5 13C10.7027 13 12.6074 11.7587 13.4891 9.99264L14.7706 7.42907C14.9213 7.12762 15.2289 6.94056 15.5645 6.94056H16.4355C16.7711 6.94056 17.0787 7.12762 17.2294 7.42907L18.5109 9.99264C19.3926 11.7587 21.2973 13 23.5 13C26.5376 13 29 10.7614 29 8C29 5.23858 26.5376 3 23.5 3C21.2973 3 19.3926 4.24128 18.5109 6.00736L17.2294 8.57093C17.0787 8.87238 16.7711 9.05944 16.4355 9.05944H15.5645C15.2289 9.05944 14.9213 8.87238 14.7706 8.57093L13.4891 6.00736C12.6074 4.24128 10.7027 3 8.5 3Z"/>
              </svg>
            </motion.div>
          </motion.div>

          {/* Foreground elements (scroll up and fade away) */}
          <motion.div style={{ y: elementsY, position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 15 }}>
            
            {/* Centered Heading */}
            <div className="hero-content" style={{ pointerEvents: 'auto' }}>
              <motion.div
                className="pill-label"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              >
                Digital brand design agency
              </motion.div>
              <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                Design & Brand<br />
                Acceleration<br />
                for SaaS Startups
              </motion.h1>
            </div>

            <motion.div
              className="hero-parallax-container"
              style={{ x: parallaxX, y: parallaxY }}
            >
              {/* SET-6: White circle (top-left, overlapping heading) */}
              <FloatingElement
                className="parallax-set-6"
                delay={0.3}
                floatConfig={{ y: [-8, 8, -8], rotate: [0, 0, 0] }}
                floatDuration={7}
              >
                <div className="placeholder-box circle heartbeat-circle">
                  <div className="dotted-line-h"></div>
                  <div className="orange-pulse-box">
                    <svg width="60%" height="60%" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                    </svg>
                  </div>
                </div>
              </FloatingElement>

              {/* SET-7: Small widget card (left side) */}
              <FloatingElement
                className="parallax-set-7"
                delay={0.35}
                floatConfig={{ y: [-10, 10, -10], rotate: [-1, 1, -1] }}
                floatDuration={6}
              >
                <div className="placeholder-box widget"></div>
              </FloatingElement>

              {/* SET-4: Dark square card 346+ (left, below heading) */}
              <FloatingElement
                className="parallax-set-4"
                delay={0.4}
                floatConfig={{ y: [-15, 15, -15], rotate: [-1.5, 1.5, -1.5] }}
                floatDuration={8}
              >
                <div className="placeholder-box square card-346">
                  <div className="pill-346">346+</div>
                  <div className="dashed-line"></div>
                  <div className="rocket-circle">🚀</div>
                  <div className="bar-chart">
                    <div className="bar"></div>
                    <div className="bar"></div>
                    <div className="bar orange-bar"></div>
                    <div className="bar"></div>
                    <div className="bar"></div>
                  </div>
                </div>
              </FloatingElement>

              {/* SET-1: "Installs" card (top right) */}
              <FloatingElement
                className="parallax-set-1"
                delay={0.3}
                direction="right"
                floatConfig={{ y: [-12, 12, -12], rotate: [1, -1, 1] }}
                floatDuration={7.5}
              >
                <div className="placeholder-box wide"></div>
              </FloatingElement>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* Bottom Right Controls */}
      <motion.div
        className="bottom-right-controls"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="pill-control">
          <span className="icon">⚡</span> Key features
        </div>
      </motion.div>

      {/* Scroll Typewriter Section */}
      <ScrollTypewriterSection />

      {/* Stat Bento Grid */}
      <StatBentoGrid />

      {/* Stages Section */}
      <StagesSection />

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <motion.h2
            className="cta-heading"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.3 }}
          >
            Ready to accelerate<br />your growth?
          </motion.h2>
          <motion.p
            className="cta-subtext"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.3 }}
          >
            Let's discuss how we can help your startup stand out with world-class design and branding.
          </motion.p>
          <motion.div
            className="cta-actions"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <a href="#" className="btn-primary cta-btn">Book a call</a>
            <a href="#" className="btn-outline-cta">View case studies</a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-brand">
              <svg width="32" height="16" viewBox="0 0 32 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.5 16C3.80558 16 0 12.4183 0 8C0 3.58172 3.80558 0 8.5 0C11.5369 0 14.1952 1.45561 15.6562 3.63923L16 4.15392L16.3438 3.63923C17.8048 1.45561 20.4631 0 23.5 0C28.1944 0 32 3.58172 32 8C32 12.4183 28.1944 16 23.5 16C20.4631 16 17.8048 14.5444 16.3438 12.3608L16 11.8461L15.6562 12.3608C14.1952 14.5444 11.5369 16 8.5 16ZM8.5 3C5.46243 3 3 5.23858 3 8C3 10.7614 5.46243 13 8.5 13C10.7027 13 12.6074 11.7587 13.4891 9.99264L14.7706 7.42907C14.9213 7.12762 15.2289 6.94056 15.5645 6.94056H16.4355C16.7711 6.94056 17.0787 7.12762 17.2294 7.42907L18.5109 9.99264C19.3926 11.7587 21.2973 13 23.5 13C26.5376 13 29 10.7614 29 8C29 5.23858 26.5376 3 23.5 3C21.2973 3 19.3926 4.24128 18.5109 6.00736L17.2294 8.57093C17.0787 8.87238 16.7711 9.05944 16.4355 9.05944H15.5645C15.2289 9.05944 14.9213 8.87238 14.7706 8.57093L13.4891 6.00736C12.6074 4.24128 10.7027 3 8.5 3Z" fill="white"/>
              </svg>
            </div>
            <div className="footer-links">
              <div className="footer-col">
                <h4>Company</h4>
                <a href="#">About us</a>
                <a href="#">Careers</a>
                <a href="#">Contact</a>
              </div>
              <div className="footer-col">
                <h4>Services</h4>
                <a href="#">Product Design</a>
                <a href="#">Branding</a>
                <a href="#">Development</a>
              </div>
              <div className="footer-col">
                <h4>Resources</h4>
                <a href="#">Blog</a>
                <a href="#">Case Studies</a>
                <a href="#">FAQ</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Outcrowd. All rights reserved.</span>
            <div className="footer-bottom-links">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
