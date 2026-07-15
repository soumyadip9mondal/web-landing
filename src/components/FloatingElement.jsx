import React from 'react';
import { motion } from 'framer-motion';

const FloatingElement = ({ 
  children, 
  className = '',
  style = {},
  delay = 0, 
  direction = 'up',
  floatConfig = { y: [-10, 10, -10], rotate: [0, 2, 0] },
  floatDuration = 6
}) => {

  // Initial entrance animation
  const initialVariants = {
    hidden: { 
      opacity: 0, 
      y: direction === 'up' ? 40 : (direction === 'down' ? -40 : 0),
      x: direction === 'left' ? 40 : (direction === 'right' ? -40 : 0),
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      x: 0,
      scale: 1,
      transition: { 
        duration: 0.8, 
        delay: delay, 
        ease: [0.16, 1, 0.3, 1] // Custom cubic-bezier for smooth snappy feel
      }
    }
  };

  return (
    <motion.div
      className={`float-element-wrapper ${className}`}
      style={style}
      initial="hidden"
      animate="visible"
      variants={initialVariants}
    >
      <div style={{ width: '100%', height: '100%' }}>
        {children}
      </div>
    </motion.div>
  );
};

export default FloatingElement;
