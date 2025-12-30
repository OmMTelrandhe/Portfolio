import React, { useEffect, useState, useMemo } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const Particle = ({ mouseX, mouseY }) => {
  // Each particle has its own random offset and spring behavior
  const offset = useMemo(() => ({
    x: (Math.random() - 0.5) * 40,
    y: Math.random() * 30 + 15, // Sit below cursor
    scale: Math.random() * 0.5 + 0.5,
    duration: Math.random() * 0.5 + 0.5
  }), []);

  const springConfig = { damping: 10 + Math.random() * 10, stiffness: 50 + Math.random() * 50 };
  const px = useSpring(mouseX, springConfig);
  const py = useSpring(mouseY, springConfig);

  return (
    <motion.div
      className="dust-particle"
      style={{
        left: px,
        top: py,
        x: offset.x,
        y: offset.y,
        scale: offset.scale,
      }}
    />
  );
};

const CursorFollower = () => {
  const [isMoved, setIsMoved] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // We'll create a fixed set of particles for performance
  const particles = useMemo(() => Array.from({ length: 30 }), []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isMoved) setIsMoved(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMoved]);

  if (!isMoved) return null;

  return (
    <div className="dust-container">
      {particles.map((_, i) => (
        <Particle key={i} mouseX={mouseX} mouseY={mouseY} />
      ))}
    </div>
  );
};

export default CursorFollower;
