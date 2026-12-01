import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useSpring, useTransform } from "framer-motion";

/**
 * Reusable 3D interactive tilt card with dynamic specular lighting and Z-depth support.
 */
const Card3D = ({
  children,
  className = "",
  maxTilt = 8,
  scaleOnHover = 1.015,
  glareOpacity = 0.14,
  onClick,
  as = "div",
}) => {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const springConfig = { stiffness: 180, damping: 24, mass: 0.5 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);
  const glareX = useSpring(50, springConfig);
  const glareY = useSpring(50, springConfig);

  const rotateX = useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const glareBackground = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(56, 189, 248, ${glareOpacity}), rgba(168, 85, 247, ${glareOpacity * 0.55}) 40%, transparent 75%)`;

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    x.set(px - 0.5);
    y.set(py - 0.5);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  const MotionTag = motion[as] || motion.div;

  return (
    <div style={{ perspective: 1200 }} className="h-full">
      <MotionTag
        ref={ref}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: scaleOnHover }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {/* Dynamic 3D Specular Sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: glareBackground }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-30 mix-blend-screen"
        />
        {children}
      </MotionTag>
    </div>
  );
};

export default Card3D;
