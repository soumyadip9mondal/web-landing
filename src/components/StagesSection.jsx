import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const stages = [
  {
    id: 1,
    title: "Sandbox",
    desc1: "This is POC stage. You have a hypothetical product idea, you want it done & tested properly to know whether it's worth the time and resources.",
    desc2: "More than 40% of our clients on this stage get initial investment for MVPs",
    cardColor: "#222222"
  },
  {
    id: 2,
    title: "Credify",
    desc1: "This is an MVP stage. You approved a product-market fit and want to start working with real users, and start initial marketing efforts.",
    desc2: "More than 25% of our clients get Series A investments to build full-scale product and start marketing",
    cardColor: "#3B6E47"
  },
  {
    id: 3,
    title: "StableOx",
    desc1: "This is a product optimisation stage. You raised the investment and faced burn-rates while expanding further.",
    desc2: "We've helped every start-up we worked with at this stage to cut costs and improve user experience",
    cardColor: "#050505"
  }
];

const StageText = React.forwardRef(({ stage }, ref) => {
  return (
    <div className="stage-text-row" ref={ref}>
      <div className="stage-text-block">
        <h2>{stage.title}</h2>
        <p>{stage.desc1}</p>
        <p className="highlight-desc">
          <strong>{stage.desc2.split(' ').slice(0, 3).join(' ')}</strong> {stage.desc2.split(' ').slice(3).join(' ')}
        </p>
      </div>
    </div>
  );
});
StageText.displayName = 'StageText';

/**
 * Each card has 3 phases driven by its text block's scroll progress (0 → 1):
 * 
 *   0.0 → 0.3  ENTERING: Card is tilted (-10deg), dimmed, blurred, waiting below
 *   0.3 → 0.7  ACTIVE:   Card is straight (0deg), fully opaque, sharp, on display
 *   0.7 → 1.0  LEAVING:  Card tilts BACK (-10deg), dims out, blurs — it stays tilted
 *                          behind the NEXT card which is now entering/active on top
 *
 * z-index is ASCENDING: Card 1 = z1, Card 2 = z2, Card 3 = z3
 * This ensures each new card naturally covers the previous one.
 * 
 * transform-origin: right top — the top-right corner is the hinge/pivot.
 * With rotate(-10deg), the LEFT side swings DOWN (the card hangs from top-right).
 */
const StageCard = ({ stage, index, scrollProgress }) => {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 900);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const smoothProgress = useSpring(scrollProgress, {
    stiffness: 35,
    damping: 22,
    restDelta: 0.001
  });

  const isLast = index === 2;

  // Rotation: gentle tilt (left side down when entering, straight when active, left side up when leaving)
  const cardRotate = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [-20, 0, 20]
  );

  // Opacity: fully opaque
  const cardOpacity = 1;

  // Filter: grayscale when inactive (grayed out), colorful when active
  const grayscaleVal = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [100, 0, 100]
  );
  const cardFilter = useTransform(grayscaleVal, (v) => `grayscale(${v}%)`);

  // Card background: gray when inactive/shifting, color when active
  const cardBg = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    ["#1E1E22", stage.cardColor, "#1E1E22"]
  );

  // Scale: slightly smaller (0.92) when entering/leaving, full size (1.0) when active
  const cardScale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    [0.92, 1, 0.92]
  );

  // Staggered opacities & translations
  const headerOpacity = useTransform(smoothProgress, [0.15, 0.45, 0.55, 0.8], [0, 1, 1, 0]);
  
  const textOpacity = useTransform(smoothProgress, [0.25, 0.48, 0.52, 0.75], [0, 1, 1, 0]);
  const textY = useTransform(smoothProgress, [0.25, 0.48, 0.52, 0.75], [15, 0, 0, -15]);

  const visualOpacity = useTransform(smoothProgress, [0.32, 0.5, 0.5, 0.7], [0, 1, 1, 0]);
  const visualY = useTransform(smoothProgress, [0.32, 0.5, 0.5, 0.7], [25, 0, 0, -25]);

  const animateHeaderOpacity = isMobile ? 1 : headerOpacity;
  const animateTextOpacity = isMobile ? 1 : textOpacity;
  const animateTextY = isMobile ? 0 : textY;
  const animateVisualOpacity = isMobile ? 1 : visualOpacity;
  const animateVisualY = isMobile ? 0 : visualY;

  // Dynamic z-index: active card gets z-index 10 to stay on top, inactive cards stack underneath with Card 1 on top
  const cardZIndex = useTransform(smoothProgress, (p) => {
    if (isLast) {
      return p > 0.35 ? 10 : (3 - index);
    }
    return (p > 0.35 && p < 0.65) ? 10 : (3 - index);
  });

  // Style properties mapped dynamically or statically based on mobile view
  const animatedStyles = isMobile
    ? {
        backgroundColor: stage.cardColor,
        opacity: 1,
        rotate: 0,
        y: 0,
        scale: 1,
        filter: "none",
        zIndex: 3 - index,
      }
    : {
        backgroundColor: cardBg,
        opacity: cardOpacity,
        rotate: cardRotate,
        filter: cardFilter,
        scale: cardScale,
        zIndex: cardZIndex,
        transformOrigin: 'right center', // Hinge along the entire right edge
        top: 0
      };

  return (
    <motion.div
      className="stage-card-wrapper"
      style={animatedStyles}
    >
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        {/* Mock UI content */}
        {stage.title === "Sandbox" && (
          <div className="mock-ui mock-ui-bootstrapped">
            <motion.div className="mock-nav" style={{ opacity: animateHeaderOpacity }}>
              <div className="mock-logo">sandbox</div>
              <div className="mock-links">
                <div className="mock-dot"></div>
                <div className="mock-dot"></div>
                <div className="mock-dot"></div>
              </div>
              <div className="mock-btn"></div>
            </motion.div>
            <div className="mock-hero">
              <motion.h3 style={{ opacity: animateTextOpacity, y: animateTextY }}>
                POC & Wireframe Prototype
              </motion.h3>
              <motion.div className="mock-wireframe" style={{ opacity: animateVisualOpacity, y: animateVisualY }}>
                <div className="mock-wire-box">
                  <span className="wire-icon">✏️</span>
                  <span className="wire-label">Wireframe</span>
                </div>
                <div className="mock-wire-box">
                  <span className="wire-icon">🧱</span>
                  <span className="wire-label">POC</span>
                </div>
                <div className="mock-wire-box">
                  <span className="wire-icon">🧪</span>
                  <span className="wire-label">Test</span>
                </div>
              </motion.div>
            </div>
          </div>
        )}
        {stage.title === "Credify" && (
          <div className="mock-ui mock-ui-seed">
            <motion.div className="mock-nav" style={{ opacity: animateHeaderOpacity }}>
              <div className="mock-logo">credify</div>
              <div className="mock-links">
                <div className="mock-dot"></div>
                <div className="mock-dot"></div>
                <div className="mock-dot"></div>
              </div>
              <div className="mock-btn"></div>
            </motion.div>
            <div className="mock-hero-series">
              <motion.h3 style={{ opacity: animateTextOpacity, y: animateTextY }}>
                Smart steps forward<br/>debt-free living
              </motion.h3>
              <motion.div className="mock-bars" style={{ opacity: animateVisualOpacity, y: animateVisualY }}>
                <div className="mock-bar b1"><div className="mock-ball"></div></div>
                <div className="mock-bar b2"></div>
                <div className="mock-bar b3"></div>
                <div className="mock-bar b4"></div>
                <div className="mock-bar b5"></div>
              </motion.div>
            </div>
          </div>
        )}
        {stage.title === "StableOx" && (
          <div className="mock-ui mock-ui-series-a">
            <motion.div className="mock-nav" style={{ opacity: animateHeaderOpacity }}>
              <div className="mock-logo">StableOx</div>
              <div className="mock-links">
                <div className="mock-dot"></div>
                <div className="mock-dot"></div>
                <div className="mock-dot"></div>
              </div>
              <div className="mock-btn"></div>
            </motion.div>
            <div className="mock-hero">
              <motion.h3 style={{ opacity: animateTextOpacity, y: animateTextY }}>
                Introducing O-USD:<br/>The Cross-Chain Stablecoin
              </motion.h3>
              <motion.div className="mock-coin-wrapper" style={{ opacity: animateVisualOpacity, y: animateVisualY }}>
                 <div className="mock-coin"></div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const StagesSection = () => {
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const ref3 = useRef(null);

  // Each text block drives its corresponding card's animation
  const { scrollYProgress: progress1 } = useScroll({
    target: ref1,
    offset: ["start 80%", "end 20%"]
  });
  const { scrollYProgress: progress2 } = useScroll({
    target: ref2,
    offset: ["start 80%", "end 20%"]
  });
  const { scrollYProgress: progress3 } = useScroll({
    target: ref3,
    offset: ["start 80%", "end 20%"]
  });

  return (
    <section className="stages-section">
      <div className="stages-split-container">
        {/* Left: scrollable text column */}
        <div className="stages-left-column">
          <StageText ref={ref1} stage={stages[0]} />
          <StageText ref={ref2} stage={stages[1]} />
          <StageText ref={ref3} stage={stages[2]} />
        </div>
        {/* Right: sticky card deck */}
        <div className="stages-right-column">
          <div className="sticky-cards-container">
            {/* Share the overall scroll progress to rotate the wheel */}
            <StageCard stage={stages[0]} index={0} scrollProgress={progress1} />
            <StageCard stage={stages[1]} index={1} scrollProgress={progress2} />
            <StageCard stage={stages[2]} index={2} scrollProgress={progress3} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StagesSection;
