import React from "react";
import { motion } from "framer-motion";
import { FiGithub, FiArrowUpRight, FiLayers } from "react-icons/fi";
import Card3D from "./Card3D";

const ProjectCard = ({ project, index, onInspect }) => {
  return (
    <Card3D
      maxTilt={9}
      scaleOnHover={1.02}
      className="group flex flex-col h-full rounded-[2.5rem] ultra-glass card-3d-edge border border-white/10 overflow-hidden transition-colors duration-500 hover:border-cyan-400/35"
    >
      {/* Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-cyan-500/10 rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

      {/* 3D Floating Category & Index Badges */}
      <div
        style={{ transform: "translateZ(42px)" }}
        className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2 pointer-events-none"
      >
        <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-[9px] font-black tracking-[0.2em] text-fuchsia-300 uppercase">
          {project.category}
        </span>
        <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/15 text-[10px] font-black tracking-[0.2em] text-cyan-300 uppercase">
          0{index + 1}
        </span>
      </div>

      {/* Image container */}
      <div
        style={{ transform: "translateZ(18px)" }}
        className="relative w-full h-[200px] overflow-hidden rounded-t-[2.5rem]"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent z-10 opacity-85" />
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Architecture Highlight Ribbon */}
        {project.architecture && (
          <div className="absolute bottom-3 left-4 right-4 z-20 flex items-center gap-2 text-[10px] font-bold text-slate-200 bg-slate-950/75 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl">
            <FiLayers className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="truncate">{project.architecture}</span>
          </div>
        )}
        {/* Shine highlight */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:animate-shine-premium z-10" />
      </div>

      {/* Content container with layered Z depth */}
      <div
        style={{ transformStyle: "preserve-3d" }}
        className="flex flex-col flex-grow p-6 sm:p-7 gap-4 relative z-20"
      >
        {/* Tags */}
        <div style={{ transform: "translateZ(24px)" }} className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[9px] font-black font-space tracking-widest uppercase px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-slate-300 group-hover:text-cyan-300 group-hover:bg-cyan-400/10 group-hover:border-cyan-400/20 transition-all duration-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title and Description */}
        <div style={{ transform: "translateZ(34px)" }} className="flex flex-col gap-1.5">
          <h3 className="text-lg sm:text-xl font-black text-white group-hover:text-cyan-400 transition-colors duration-300 uppercase tracking-tight">
            {project.name}
          </h3>
          <p className="text-slate-300 text-xs font-medium leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Action Bar */}
        <div
          style={{ transform: "translateZ(40px)" }}
          className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between gap-3"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect && onInspect(project);
            }}
            className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
          >
            <span>Architecture Spec</span>
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            whileHover={{ scale: 1.15, rotate: 6 }}
            whileTap={{ scale: 0.9 }}
            aria-label={`Open ${project.name} repository`}
            title="View Source on GitHub"
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-cyan-400 hover:text-slate-950 flex items-center justify-center border border-white/10 hover:border-cyan-400 text-white transition-colors duration-300 shadow-lg"
          >
            <FiGithub className="w-4 h-4" />
          </motion.a>
        </div>
      </div>
    </Card3D>
  );
};

export default ProjectCard;
