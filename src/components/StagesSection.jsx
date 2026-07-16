import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const stages = [
  {
    id: 1,
    title: "Bootstrapped",
    desc1: "This is POC stage. You have a hypothetical product idea, you want it done & tested properly to know whether it's worth the time and resources.",
    desc2: "More than 40% of our clients on this stage get initial investment for MVPs",
    cardColor: "#222222"
  },
  {
    id: 2,
    title: "Seed",
    desc1: "This is an MVP stage. You approved a product-market fit and want to start working with real users, and start initial marketing efforts.",
    desc2: "More than 25% of our clients get Series A investments to build full-scale product and start marketing",
    cardColor: "#050505"
  },
  {
    id: 3,
    title: "Series A",
    desc1: "This is a product optimisation stage. You raised the investment and faced burn-rates while expanding further.",
    desc2: "We've helped every start-up we worked with at this stage to cut costs and improve user experience",
    cardColor: "#3B6E47" 
  }
];

const StageBlock = ({ stage }) => {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 10%"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001
  });

  // Text Animations
  const textOpacity = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0.2, 1, 1, 0.2]);
  const textY = useTransform(smoothProgress, [0, 0.3, 0.7, 1], ["50px", "0px", "0px", "-50px"]);

  // Card Animations
  const cardOpacity = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0.1, 1, 1, 0.1]);
  const cardY = useTransform(smoothProgress, [0, 0.3, 0.7, 1], ["20vh", "0vh", "0vh", "-20vh"]);
  const cardX = useTransform(smoothProgress, [0, 0.3, 0.7, 1], ["15vw", "0vw", "0vw", "-5vw"]);
  const cardRotate = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [-25, 0, 0, 15]);
  const cardBlur = useTransform(smoothProgress, [0, 0.3, 0.7, 1], ["blur(15px)", "blur(0px)", "blur(0px)", "blur(15px)"]);
  const cardScale = useTransform(smoothProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);

  return (
    <div className="stage-row" ref={ref}>
      <div className="stage-left">
        <motion.div
          className="stage-text-block"
          style={{ opacity: textOpacity, y: textY }}
        >
          <h2>{stage.title}</h2>
          <p>{stage.desc1}</p>
          <p className="highlight-desc">
            <strong>{stage.desc2.split(' ').slice(0, 3).join(' ')}</strong> {stage.desc2.split(' ').slice(3).join(' ')}
          </p>
        </motion.div>
      </div>
      <div className="stage-right">
        <motion.div
          className="stage-card-wrapper"
          style={{ 
            backgroundColor: stage.cardColor,
            opacity: cardOpacity,
            y: cardY,
            x: cardX,
            rotate: cardRotate,
            filter: cardBlur,
            scale: cardScale
          }}
        >
          {/* Mock UI for cards to resemble the screenshot */}
          {stage.title === "Seed" && (
            <div className="mock-ui mock-ui-seed">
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
                <h3>Introducing OxUSD:<br/>The Cross-Chain Stablecoin</h3>
                <div className="mock-coin-wrapper">
                   <div className="mock-coin"></div>
                </div>
              </div>
            </div>
          )}
          {stage.title === "Series A" && (
            <div className="mock-ui mock-ui-series-a">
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
                <h3>Smart steps toward<br/>debt-free living</h3>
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
        </motion.div>
      </div>
    </div>
  );
};

const StagesSection = () => {
  return (
    <section className="stages-section">
      <div className="stages-container">
        {stages.map((stage) => (
          <StageBlock key={stage.id} stage={stage} />
        ))}
      </div>
    </section>
  );
};

export default StagesSection;
