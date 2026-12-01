import React from "react";
import { motion } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";
import { scrollToSection } from "./Navbar";

const Footer = () => (
  <footer className="mt-8 flex flex-col gap-8">
    <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />

    <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-12">
      <div className="flex flex-col gap-1.5 items-center md:items-start">
        <span className="text-xl font-black tracking-tighter text-white">SAMIR ISLAM</span>
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
          Frontend Developer &amp; QA
        </span>
      </div>

      <p className="text-slate-400 text-xs font-bold tracking-widest uppercase">
        &copy; {new Date().getFullYear()} All rights reserved.
      </p>

      <div className="flex items-center gap-5">
        {["Home", "Portfolio", "Blog", "Contact"].map((item) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            whileHover={{ y: -2, color: "#22d3ee" }}
            className="text-[10px] font-black uppercase tracking-widest text-slate-400 transition-colors"
          >
            {item}
          </motion.a>
        ))}

        <button
          type="button"
          onClick={() => scrollToSection("home")}
          aria-label="Back to top"
          className="p-2.5 rounded-xl glass-card border border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-all"
        >
          <FiArrowUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
