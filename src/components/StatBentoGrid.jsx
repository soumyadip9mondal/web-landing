import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

function StatCard({ children, className = "", direction = "bottom", customHidden = {} }) {
  const isLeft = direction === "left";
  const ref = useRef(null);

  // Track the card's position relative to the viewport
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "start 45%"] 
  });

  // Add a spring to smooth out the scroll scrubbing
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001
  });

  const startX = customHidden.x || (isLeft ? "-40vw" : "40vw");
  const startY = customHidden.y !== undefined ? customHidden.y : 100;
  const startRotate = customHidden.rotate !== undefined ? customHidden.rotate : (isLeft ? -20 : 20);

  const opacity = useTransform(smoothProgress, [0, 1], [0, 1]);
  const y = useTransform(smoothProgress, [0, 1], [startY, 0]);
  const x = useTransform(smoothProgress, [0, 1], [startX, "0vw"]); 
  const rotate = useTransform(smoothProgress, [0, 1], [startRotate, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.96, 1]);
  const veilOpacity = useTransform(smoothProgress, [0, 1], [1, 0]);
  const blur = useTransform(smoothProgress, [0, 1], ["blur(6px)", "blur(0px)"]);
  const borderRadius = useTransform(
    smoothProgress,
    [0, 1],
    ["62% 38% 55% 45% / 48% 42% 58% 52%", "28px 28px 28px 28px / 28px 28px 28px 28px"]
  );

  return (
    <motion.div
      ref={ref}
      className={`stat-card ${className}`}
      style={{
        opacity,
        y,
        x,
        scale,
        rotate,
        filter: blur,
        borderRadius
      }}
    >
      <motion.div 
        className={`card-veil ${isLeft ? 'veil-left' : 'veil-right'}`}
        style={{ opacity: veilOpacity }}
      />
      <div className="card-inner-content">
        {children}
      </div>
    </motion.div>
  );
}

const StatBentoGrid = () => {
  return (
    <section className="bento-section">
      <div className="bento-container">
        {/* Left Column */}
        <div className="bento-column">
          {/* Card 1: $300m */}
          <StatCard direction="left" customHidden={{ x: "-40vw", y: 100, rotate: -20 }}>
            <div className="card-top-pill">
              <div className="icon-circle">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#FF5722">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <span className="pill-text">Business‑driven UX</span>
            </div>
            <div className="card-content">
              <div className="stat-text">$300m</div>
              <p className="desc-text">In funding clients raised owing to our design work</p>
            </div>
          </StatCard>

          {/* Card 3: 100M */}
          <StatCard direction="left" customHidden={{ x: "-40vw", y: 100, rotate: -20 }}>
            <div className="card-top-avatar">
              <div className="avatar-stack">
                <div className="avatar-circle rocket-avatar">🚀</div>
                <div className="avatar-circle" style={{background: '#4CAF50'}}></div>
                <div className="avatar-circle" style={{background: '#2196F3'}}></div>
                <div className="avatar-circle" style={{background: '#FFC107'}}></div>
              </div>
            </div>
            <div className="card-content">
              <div className="stat-text">100M</div>
              <p className="desc-text">Active users experiencing our design every day via products we made</p>
            </div>
          </StatCard>
        </div>

        {/* Right Column (Staggered/offset) */}
        <div className="bento-column offset-col">
          {/* Card 2: 60+ */}
          <StatCard direction="right" customHidden={{ x: "40vw", y: 100, rotate: 20 }}>
            <div className="card-top-badge right">
              <div className="ring-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                <svg className="ring-progress" viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="18" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
                  <circle cx="20" cy="20" r="18" fill="none" stroke="#FF5722" strokeWidth="2" strokeDasharray="113" strokeDashoffset="40" strokeLinecap="round" transform="rotate(-90 20 20)" />
                </svg>
              </div>
            </div>
            <div className="card-content">
              <div className="stat-text">60+</div>
              <p className="desc-text">World's biggest international design awards won</p>
            </div>
          </StatCard>

          {/* Card 4: 24% */}
          <StatCard direction="right" customHidden={{ x: "40vw", y: 100, rotate: 20 }}>
            <div className="card-top-pill right">
              <span className="pill-icon">💪</span>
              <span className="pill-indicator">▲16%</span>
              <svg width="24" height="12" viewBox="0 0 24 12" fill="none" stroke="#4CAF50" strokeWidth="2" style={{marginLeft: 8}}>
                <path d="M0 10 Q 6 0 12 6 T 24 2" />
              </svg>
            </div>
            <div className="card-content">
              <div className="stat-text">24%</div>
              <p className="desc-text">Of total marketing budgets converted into sales with our branding & materials</p>
            </div>
          </StatCard>
        </div>
      </div>
    </section>
  );
};

export default StatBentoGrid;
