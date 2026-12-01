import React from "react";
import { motion } from "framer-motion";
import Card3D from "./Card3D";

const stats = [
  { value: "05", label: "Years Experience", accent: "from-cyan-400 to-blue-500" },
  { value: "24", label: "Projects Completed", accent: "from-fuchsia-500 to-rose-500" },
  { value: "18", label: "Expert Tools", accent: "from-yellow-400 to-orange-500" },
];

const Stats = () => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
    {stats.map((stat, idx) => (
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: idx * 0.1, duration: 0.8 }}
      >
        <Card3D
          maxTilt={12}
          scaleOnHover={1.03}
          className="group glass-card card-3d-edge rounded-3xl p-6 border border-white/10 flex flex-col gap-3"
        >
          <div style={{ transform: "translateZ(26px)" }} className="flex flex-col gap-1">
            <span
              className={`text-5xl font-black font-space text-transparent bg-clip-text bg-gradient-to-br ${stat.accent} tracking-tighter transition-all duration-500 group-hover:scale-105 origin-left`}
            >
              {stat.value}
              <span className="text-2xl text-white ml-0.5 opacity-25 font-space">+</span>
            </span>
            <div className="w-12 h-1.5 bg-white/5 rounded-full overflow-hidden mt-1">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ delay: 0.5 + idx * 0.2, duration: 1 }}
                className={`h-full bg-gradient-to-r ${stat.accent}`}
              />
            </div>
          </div>
          <div style={{ transform: "translateZ(18px)" }} className="flex flex-col">
            <span className="text-[10px] font-black text-slate-400 tracking-[0.25em] uppercase group-hover:text-white transition-colors">
              {stat.label}
            </span>
          </div>
        </Card3D>
      </motion.div>
    ))}
  </div>
);

export default Stats;
