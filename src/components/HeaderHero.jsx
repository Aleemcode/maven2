import React, { useRef, Suspense, lazy } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// three.js + R3F is ~150KB gzip for a 123px decorative banner — keep it
// out of the initial bundle and fade it in behind a flat fallback.
const HeaderShaderCanvas = lazy(() => import('./HeaderShaderCanvas'));

export default function HeaderHero({ activeColor }) {
  const containerRef = useRef(null);

  // Framer Motion spring physics for mouse parallax text movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring damping for fluid dragging movement
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Map mouse position to text translation and subtle 3D rotation
  const textX = useTransform(smoothX, [-300, 300], [-18, 18]);
  const textY = useTransform(smoothY, [-60, 60], [-8, 8]);
  const textRotateX = useTransform(smoothY, [-60, 60], [6, -6]);
  const textRotateY = useTransform(smoothX, [-300, 300], [-6, 6]);

  const handleMouseMove = (e) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const MARQUEE_ITEM = "Aleem Akinyoola  —  I design the experience, I think in front-end  —  Aleem Akinyoola  —  I design the experience, I think in front-end  —  ";

  return (
    <div
      ref={containerRef}
      className="top-shader-banner"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
    >
      {/* High-Density Particle Physics WebGL Embers Canvas (code-split) */}
      <Suspense fallback={<div className="shader-fallback" />}>
        <HeaderShaderCanvas activeColor={activeColor} />
      </Suspense>

      {/* Infinite Horizontal Ticker Wrapper with Mouse Spring Parallax */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          pointerEvents: 'none',
          zIndex: 2,
          overflow: 'hidden',
          x: textX,
          y: textY,
          rotateX: textRotateX,
          rotateY: textRotateY,
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Seamless Infinite Marquee Sliding Track */}
        <motion.div
          className="infinite-marquee-track"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 32, ease: 'linear' }}
          style={{ display: 'flex', whiteSpace: 'nowrap', willChange: 'transform' }}
        >
          <span className="marquee-stroke-text">
            {MARQUEE_ITEM}
          </span>
          <span className="marquee-stroke-text">
            {MARQUEE_ITEM}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
