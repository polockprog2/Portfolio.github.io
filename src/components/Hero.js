import React from "react";
import { motion } from "framer-motion";
import { FiBox, FiArrowDownRight, FiSend } from "react-icons/fi";
import Stats from "./Stats";
import TypingAnimation from "./TypingAnimation";

const highlights = [
  "Frontend Architecture",
  "QA Automation",
  "Full-Stack Systems",
];

const Hero = ({ onEnterExplore }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col gap-7"
    >
      <div className="flex flex-col gap-5">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="flex items-center gap-2.5 text-cyan-300 font-black uppercase tracking-[0.32em] text-[10px] bg-cyan-400/10 w-fit px-4 py-1.5 rounded-full border border-cyan-400/25 shadow-glow"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
          Available for Projects • 3D Spatial Portfolio
        </motion.div>

        <h1 className="text-5xl sm:text-7xl xl:text-[5.25rem] font-black tracking-tighter leading-[0.88] drop-shadow-[0_20px_35px_rgba(2,6,23,0.85)]">
          CRAFTING <br />
          <span className="bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            DIGITAL
          </span>{" "}
          <br />
          <span className="text-glow-gradient-cyan">EXCELLENCE</span>
        </h1>

        <div className="text-sm md:text-base font-black font-space text-slate-300 uppercase tracking-[0.22em] flex flex-wrap gap-2 items-center">
          <span className="text-slate-400">Specializing in</span>
          <TypingAnimation />
        </div>
      </div>

      <p className="max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed font-medium">
        I bridge the gap between complex engineering and intuitive design, delivering high-performance web applications with a focus on quality, reliability, and precision.
      </p>

      {/* Core Focus Pills */}
      <div className="flex flex-wrap gap-2.5">
        {highlights.map((item) => (
          <span
            key={item}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900/60 border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3.5 pt-1">
        <motion.a
          href="#portfolio"
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="px-8 py-4 bg-white text-slate-950 font-black rounded-2xl transition-all duration-300 shadow-2xl hover:bg-cyan-400 hover:shadow-cyan-400/25 uppercase tracking-widest text-xs inline-flex items-center gap-2.5"
        >
          <span>Explore Work</span>
          <FiArrowDownRight className="w-4 h-4" />
        </motion.a>

        <motion.a
          href="#contact"
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="px-8 py-4 border border-white/15 rounded-2xl font-black bg-slate-900/50 hover:bg-white/10 hover:border-cyan-400/40 backdrop-blur-md transition-all duration-300 uppercase tracking-widest text-xs text-slate-100 inline-flex items-center gap-2.5"
        >
          <FiSend className="w-3.5 h-3.5 text-cyan-400" />
          <span>Let's Talk</span>
        </motion.a>

        {onEnterExplore && (
          <motion.button
            type="button"
            onClick={onEnterExplore}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-4 border border-cyan-400/35 rounded-2xl font-black bg-cyan-400/10 text-cyan-300 backdrop-blur-md transition-all duration-300 uppercase tracking-widest text-xs hover:bg-cyan-400/20 hover:border-cyan-400/60 inline-flex items-center gap-2.5 shadow-[0_0_25px_rgba(34,211,238,0.12)]"
          >
            <FiBox className="w-4 h-4" />
            <span>Orbit 3D Scene</span>
          </motion.button>
        )}
      </div>

      <div className="mt-4">
        <Stats />
      </div>
    </motion.section>
  );
};

export default Hero;
