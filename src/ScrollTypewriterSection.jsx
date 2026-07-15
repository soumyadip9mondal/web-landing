import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const Word = ({ children, progress, range }) => {
  // Map this word's specific segment of the scroll to its opacity
  const opacity = useTransform(progress, range, [0, 1]);
  
  return (
    <span className="typewriter-word">
      <motion.span style={{ opacity }}>
        {children}
      </motion.span>
      {" "}
    </span>
  );
};

const ScrollTypewriterSection = () => {
  const containerRef = useRef(null);
  
  // Track scroll progress through this specific 200vh section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"]
  });

  // Apply a tighter spring physics damper so it's incredibly smooth but highly responsive (fast)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 40,
    restDelta: 0.001
  });

  const text = "Empowering employees through smarter workforce management.";
  const words = text.split(" ");

  return (
    <section ref={containerRef} className="typewriter-section">
      <div className="typewriter-sticky">
        <p className="typewriter-text">
          {words.map((word, i) => {
            // Increase the gradient wave width to 5 words for an even smoother fade
            const lookaheadWords = 5;
            const step = 1.0 / (words.length + lookaheadWords - 1);
            const startOffset = lookaheadWords * step;
            
            // The word is fully visible here
            const end = startOffset + (i * step);
            // The word starts fading in 'lookaheadWords' BEFORE it needs to be fully lit
            const start = end - (lookaheadWords * step);
            
            return (
              <Word key={i} progress={smoothProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </p>
      </div>
    </section>
  );
};

export default ScrollTypewriterSection;
