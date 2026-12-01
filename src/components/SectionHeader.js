import React from "react";
import { motion } from "framer-motion";

/**
 * Unified section header with spatial index eyebrow, bold title, accent bar, and optional right action slot.
 */
const SectionHeader = ({
  index,
  eyebrow,
  title,
  description,
  accentClass = "bg-cyan-400",
  action,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col md:flex-row md:items-end justify-between gap-6"
    >
      <div className="flex flex-col gap-3">
        {(index || eyebrow) && (
          <div className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-[0.28em] text-slate-400 font-space">
            {index && <span className="text-cyan-400">{index}</span>}
            {index && eyebrow && <span className="text-slate-600">{"//"}</span>}
            {eyebrow && <span>{eyebrow}</span>}
          </div>
        )}
        <div className="flex flex-col gap-2.5">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-white">
            {title}
          </h2>
          <div className={`w-20 h-1.5 rounded-full ${accentClass}`} />
        </div>
        {description && (
          <p className="text-slate-400 max-w-2xl leading-relaxed text-sm sm:text-base font-medium mt-1">
            {description}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
};

export default SectionHeader;
