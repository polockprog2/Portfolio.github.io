import React, { useEffect, useState } from "react";
import { scrollToSection } from "./Navbar";

const WAYPOINT_SECTIONS = [
  { id: "home", label: "Intro", code: "00" },
  { id: "portfolio", label: "Projects", code: "01" },
  { id: "skills", label: "Skills", code: "02" },
  { id: "tools", label: "Tools", code: "03" },
  { id: "github", label: "GitHub", code: "04" },
  { id: "progress", label: "Activity", code: "05" },
  { id: "leetcode", label: "LeetCode", code: "06" },
  { id: "blog", label: "Logs", code: "07" },
  { id: "contact", label: "Contact", code: "08" },
];

const SpatialRail = () => {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const observers = [];
    WAYPOINT_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(id);
          });
        },
        { root: null, rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <aside
      aria-label="Section Waypoint Rail"
      className="hidden 2xl:flex fixed right-7 top-1/2 -translate-y-1/2 z-30 flex-col gap-2.5 p-2.5 rounded-3xl ultra-glass border border-white/10"
    >
      {WAYPOINT_SECTIONS.map((wp) => {
        const isActive = activeId === wp.id;
        return (
          <button
            key={wp.id}
            type="button"
            onClick={() => scrollToSection(wp.id)}
            title={`${wp.code} · ${wp.label}`}
            className="group flex items-center justify-end gap-2.5 py-1 px-1.5 rounded-xl focus:outline-none"
          >
            <span
              className={`text-[9px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                isActive
                  ? "text-cyan-300 opacity-100 translate-x-0"
                  : "text-slate-400 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0"
              }`}
            >
              {wp.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? "w-2.5 h-6 bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.7)]"
                  : "w-2 h-2 bg-white/20 group-hover:bg-cyan-400/70"
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
};

export default SpatialRail;
