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
    stiffness: 40,
    damping: 18,
    restDelta: 0.001
  });

  const isLast = index === 2;

  // Rotation: gentle tilt (left side down when entering, straight when active, left side up when leaving)
  const cardRotate = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isLast ? [-20, 0, 0] : [-20, 0, 20]
  );

  // Opacity: visible but dimmed (0.35) when entering/leaving, fully opaque (1.0) when active
  const cardOpacity = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isLast ? [0.35, 1, 1] : [0.35, 1, 0.35]
  );

  // Blur: slightly blurred (4px) when off-screen, sharp (0px) when active
  const cardBlur = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isLast ? ["blur(4px)", "blur(0px)", "blur(0px)"] : ["blur(4px)", "blur(0px)", "blur(4px)"]
  );

  // Scale: slightly smaller (0.92) when entering/leaving, full size (1.0) when active
  const cardScale = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isLast ? [0.92, 1, 1] : [0.92, 1, 0.92]
  );

  // Dynamic z-index: active card gets z-index 10 to stay on top, inactive cards stack underneath with Card 1 on top
  const cardZIndex = useTransform(smoothProgress, (p) => {
    if (isLast) {
      return p > 0.35 ? 10 : (3 - index);
    }
    return (p > 0.35 && p < 0.65) ? 10 : (3 - index);
  });

  // Custom offsets — all three must fit within the 70vh sticky container
  const offsets = [0, 100, 200];
  const baseOffset = offsets[index];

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
        backgroundColor: stage.cardColor,
        opacity: cardOpacity,
        rotate: cardRotate,
        filter: cardBlur,
        scale: cardScale,
        zIndex: cardZIndex,
        transformOrigin: 'right center', // Hinge along the entire right edge
        top: `${baseOffset}px`
      };

  return (
    <motion.div
      className="stage-card-wrapper"
      style={animatedStyles}
    >
      {/* Mock UI content */}
      {stage.title === "Sandbox" && (
        <div className="mock-ui mock-ui-bootstrapped">
          <div className="mock-nav">
            <div className="mock-logo">sandbox</div>
            <div className="mock-links">
              <div className="mock-dot"></div>
              <div className="mock-dot"></div>
              <div className="mock-dot"></div>
            </div>
            <div className="mock-btn"></div>
          </div>
          <div className="mock-hero">
            <h3>POC & Wireframe Prototype</h3>
            <div className="mock-wireframe">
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
            </div>
          </div>
        </div>
      )}
      {stage.title === "Credify" && (
        <div className="mock-ui mock-ui-seed">
          <div className="mock-nav">
            <div className="mock-logo">credify</div>
            <div className="mock-links">
              <div className="mock-dot"></div>
              <div className="mock-dot"></div>
              <div className="mock-dot"></div>
            </div>
            <div className="mock-btn"></div>
          </div>
          <div className="mock-hero-series">
            <h3>Smart steps forward<br/>debt-free living</h3>
            <div className="mock-bars">
              <div className="mock-bar b1"><div className="mock-ball"></div></div>
              <div className="mock-bar b2"></div>
              <div className="mock-bar b3"></div>
              <div className="mock-bar b4"></div>
              <div className="mock-bar b5"></div>
            </div>
          </div>
        </div>
      )}
      {stage.title === "StableOx" && (
        <div className="mock-ui mock-ui-series-a">
          <div className="mock-nav">
            <div className="mock-logo">StableOx</div>
            <div className="mock-links">
              <div className="mock-dot"></div>
              <div className="mock-dot"></div>
              <div className="mock-dot"></div>
            </div>
            <div className="mock-btn"></div>
          </div>
          <div className="mock-hero">
            <h3>Introducing O-USD:<br/>The Cross-Chain Stablecoin</h3>
            <div className="mock-coin-wrapper">
               <div className="mock-coin"></div>
            </div>
          </div>
        </div>
      )}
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
