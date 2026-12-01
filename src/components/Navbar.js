import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FiHome, FiFolder, FiEdit2, FiTrendingUp, FiCpu, FiMail, FiBox, FiLayers } from "react-icons/fi";
import Magnetic from "./Magnetic";

const navItems = [
  { icon: <FiHome />, label: "Home", target: "home" },
  { icon: <FiFolder />, label: "Portfolio", target: "portfolio" },
  { icon: <FiEdit2 />, label: "Blog", target: "blog" },
  { icon: <FiTrendingUp />, label: "Progress", target: "progress" },
  { icon: <FiCpu />, label: "LeetCode", target: "leetcode" },
  { icon: <FiMail />, label: "Contact", target: "contact" },
];

export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

const Navbar = ({ exploreMode = false, onToggleExplore, depthZ = 0 }) => {
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = navItems.map((n) => n.target);
    const observers = [];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(id);
          });
        },
        { root: null, threshold: 0.25 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <div className="flex flex-col items-center px-3">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-pink-500 origin-left z-50 shadow-glow-cyan"
        style={{ scaleX }}
      />

      <div className="flex flex-wrap items-center justify-center gap-3 mt-6 sm:mt-8">
        <nav className="flex items-center justify-center gap-1 sm:gap-2 ultra-glass rounded-full px-2 py-2 shadow-glass backdrop-blur-2xl border-white/10">
          {navItems.map((item, idx) => {
            const isActive = active === item.target;
            return (
              <Magnetic key={idx} strength={0.3}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative flex items-center gap-2.5 px-3.5 sm:px-5 py-2.5 rounded-full transition-all duration-500 focus:outline-none ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                  onClick={() => {
                    if (exploreMode && onToggleExplore) onToggleExplore(false);
                    setTimeout(() => scrollToSection(item.target), 80);
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-white/10 rounded-full border border-white/10 shadow-inner"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.8 }}
                    />
                  )}
                  <span className={`text-lg sm:text-xl relative z-10 transition-colors duration-500 ${isActive ? "text-cyan-400" : ""}`}>
                    {item.icon}
                  </span>
                  <span className="text-xs font-black uppercase tracking-[0.2em] relative z-10 hidden md:block">
                    {item.label}
                  </span>
                </motion.button>
              </Magnetic>
            );
          })}
        </nav>

        {/* 3D Spatial Orbit Toggle + Z-Depth HUD */}
        {onToggleExplore && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onToggleExplore(!exploreMode)}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-full ultra-glass border text-[10px] font-black uppercase tracking-[0.22em] transition-all duration-300 shadow-glass ${
              exploreMode
                ? "border-cyan-400/60 bg-cyan-400/20 text-cyan-200 shadow-[0_0_25px_rgba(34,211,238,0.28)]"
                : "border-white/10 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-300"
            }`}
          >
            {exploreMode ? <FiLayers className="w-4 h-4 text-cyan-300" /> : <FiBox className="w-4 h-4 text-cyan-400" />}
            <span>{exploreMode ? "Exit 3D Orbit" : "3D Orbit"}</span>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-slate-950/60 border border-white/10 text-[9px] text-cyan-400 font-space">
              Z:-{depthZ}m
            </span>
          </motion.button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
