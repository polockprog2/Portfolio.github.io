import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiChevronLeft,
  FiChevronRight,
  FiBox,
  FiGrid,
  FiX,
  FiGithub,
  FiCpu,
  FiShield,
  FiLayers,
} from "react-icons/fi";
import ProjectCard from "./ProjectCard";
import SectionHeader from "./SectionHeader";

const projectCategories = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "qa", label: "QA & Testing" },
  { id: "frontend", label: "Frontend & UI" },
];

const projects = [
  {
    name: "Baksho Grocery Ecommerce",
    category: "Full-Stack",
    filterKey: "fullstack",
    architecture: "Next.js App Router · Prisma ORM · Real-Time Cart State",
    description:
      "A high-performance full-stack grocery ecosystem featuring real-time inventory orchestration and a seamless, conversion-optimized checkout experience.",
    link: "https://github.com/polockprog2/Baksho",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
    tags: ["Next.js", "Node.js", "Prisma", "Tailwind"],
    engineeringHighlights: [
      "Normalized Prisma schema modeling products, inventory stock, and checkout orders.",
      "Responsive product catalog with instant filtering and low-latency cart updates.",
      "Modular REST API handlers separating validation, pricing, and persistence layers.",
    ],
    qaFocus: "Boundary validation on cart quantities, stock checks, and checkout flows.",
  },
  {
    name: "Ru Research Hub",
    category: "Frontend & UI",
    filterKey: "frontend",
    architecture: "Next.js 16 · Zustand Store · Motion Choreography",
    description:
      "A state-of-the-art academic ecosystem for paper discovery, real-time researcher collaboration, and knowledge sharing, built with the latest web standards.",
    link: "https://github.com/polockprog2/ru-research-hub",
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
    tags: ["Next.js 16", "Tailwind v4", "Framer Motion", "Zustand"],
    engineeringHighlights: [
      "Selective Zustand state slices preventing unnecessary component tree re-renders.",
      "Fluid Framer Motion transitions paired with Tailwind v4 utility tokens.",
      "Structured paper discovery interface designed for rapid academic navigation.",
    ],
    qaFocus: "Layout stability across viewports and interactive filter state consistency.",
  },
  {
    name: "Quality Automation Framework",
    category: "QA & Testing",
    filterKey: "qa",
    architecture: "Selenium WebDriver · Cypress E2E · Page Object Model",
    description:
      "A comprehensive end-to-end testing suite leveraging Selenium and Cypress for high-assurance web delivery and regression stability.",
    link: "https://github.com/polockprog2/QA-Automation-testing-using-Selenium-tool",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    tags: ["Selenium", "Cypress", "Automation", "QA"],
    engineeringHighlights: [
      "Page Object Model abstraction isolating locators from business test assertions.",
      "Explicit wait strategies replacing brittle sleeps to eliminate CI flakiness.",
      "Reusable regression test suites covering critical authentication and form journeys.",
    ],
    qaFocus: "Deterministic cross-browser assertions and automated regression coverage.",
  },
  {
    name: "Enterprise Scheduling System",
    category: "Full-Stack",
    filterKey: "fullstack",
    architecture: "React SPA · Django REST · MySQL Relational Sync",
    description:
      "A mission-critical collaborative platform featuring advanced task orchestration and real-time enterprise resource synchronization.",
    link: "https://github.com/polockprog2/Corporate-Calendar",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Django", "MySQL", "Scalability"],
    engineeringHighlights: [
      "Decoupled React frontend communicating with Django API endpoints backed by MySQL.",
      "Role-aware calendar event orchestration and team task assignment workflows.",
      "Structured backend serializers enforcing clean input contracts and data integrity.",
    ],
    qaFocus: "API contract verification and conflict-free schedule state updates.",
  },
];

const RecentProjects = () => {
  const [viewMode, setViewMode] = useState("stage3d");
  const [filterCat, setFilterCat] = useState("all");
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    filterCat === "all"
      ? projects
      : projects.filter((p) => p.filterKey === filterCat);

  const safeIdx = Math.min(activeIdx, Math.max(visibleProjects.length - 1, 0));
  const activeProject = visibleProjects[safeIdx] || visibleProjects[0];

  useEffect(() => {
    setActiveIdx(0);
  }, [filterCat]);

  useEffect(() => {
    if (!selectedProject) return;
    const onEsc = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [selectedProject]);

  const handlePrev = () => {
    if (visibleProjects.length <= 1) return;
    setActiveIdx((prev) => (prev - 1 + visibleProjects.length) % visibleProjects.length);
  };

  const handleNext = () => {
    if (visibleProjects.length <= 1) return;
    setActiveIdx((prev) => (prev + 1) % visibleProjects.length);
  };

  const handleStageKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const getRelativeOffset = (idx) => {
    const len = visibleProjects.length;
    if (len <= 1) return 0;
    let diff = idx - safeIdx;
    if (len === 2) {
      return diff === 0 ? 0 : diff > 0 ? 1 : -1;
    }
    const half = len / 2;
    if (diff > half) diff -= len;
    if (diff < -half) diff += len;
    return diff;
  };

  const modeSwitcher = (
    <div className="flex items-center gap-1.5 bg-slate-900/70 p-1.5 rounded-2xl border border-white/10 w-fit">
      <button
        type="button"
        onClick={() => setViewMode("stage3d")}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
          viewMode === "stage3d"
            ? "bg-cyan-400/20 text-cyan-300 border border-cyan-400/35 shadow-[0_0_20px_rgba(34,211,238,0.15)]"
            : "text-slate-400 hover:text-white border border-transparent"
        }`}
      >
        <FiBox className="w-3.5 h-3.5" />
        3D Stage
      </button>
      <button
        type="button"
        onClick={() => setViewMode("grid")}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
          viewMode === "grid"
            ? "bg-white/10 text-white border border-white/15"
            : "text-slate-400 hover:text-white border border-transparent"
        }`}
      >
        <FiGrid className="w-3.5 h-3.5" />
        Grid
      </button>
    </div>
  );

  return (
    <section className="flex flex-col gap-8">
      <SectionHeader
        index="01"
        eyebrow="Selected Case Studies"
        title="Featured Work"
        accentClass="bg-fuchsia-500"
        description="Explore my engineering milestones across full-stack architecture, interactive frontend systems, and automated quality assurance."
        action={modeSwitcher}
      />

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2 bg-slate-900/60 p-1.5 rounded-2xl border border-white/10 w-fit">
          {projectCategories.map((cat) => {
            const active = filterCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilterCat(cat.id)}
                className={`relative px-3.5 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-wider transition-colors ${
                  active ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="project-filter-pill"
                    className="absolute inset-0 bg-fuchsia-500/20 border border-fuchsia-400/35 rounded-xl"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 font-space">
          Showing {visibleProjects.length} of {projects.length} Builds
        </span>
      </div>

      {viewMode === "stage3d" ? (
        <div className="flex flex-col gap-6">
          {/* Curved 3D Perspective Carousel */}
          <div
            tabIndex={0}
            onKeyDown={handleStageKeyDown}
            aria-label="3D Project Carousel — use left and right arrow keys"
            style={{ perspective: 1500 }}
            className="relative h-[500px] sm:h-[525px] w-full flex items-center justify-center overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/35 backdrop-blur-sm focus:outline-none focus:border-cyan-400/40"
          >
            {/* Floor Holographic Platform Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 w-[75%] h-14 rounded-full bg-gradient-to-r from-cyan-500/20 via-fuchsia-500/20 to-cyan-500/20 blur-2xl"
            />

            <div
              style={{ transformStyle: "preserve-3d" }}
              className="relative w-full h-full flex items-center justify-center"
            >
              {visibleProjects.map((project, i) => {
                const offset = getRelativeOffset(i);
                const absOffset = Math.abs(offset);
                const isCenter = offset === 0;
                const translateX = offset * 235;
                const translateZ = -absOffset * 185;
                const rotateY = offset * -24;
                const scale = isCenter ? 1 : Math.max(0.72, 1 - absOffset * 0.16);
                const opacity = absOffset > 1 ? 0.22 : isCenter ? 1 : 0.62;

                return (
                  <motion.div
                    key={project.name}
                    animate={{
                      x: translateX,
                      z: translateZ,
                      rotateY,
                      scale,
                      opacity,
                    }}
                    transition={{ type: "spring", stiffness: 170, damping: 24 }}
                    onClick={() => !isCenter && setActiveIdx(i)}
                    style={{
                      zIndex: 30 - absOffset * 10,
                      transformStyle: "preserve-3d",
                    }}
                    className={`absolute w-[275px] sm:w-[375px] h-[455px] ${
                      isCenter ? "cursor-default" : "cursor-pointer"
                    }`}
                  >
                    <ProjectCard
                      project={project}
                      index={projects.indexOf(project)}
                      onInspect={setSelectedProject}
                    />
                  </motion.div>
                );
              })}
            </div>

            {visibleProjects.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="absolute left-3 sm:left-5 z-40 w-11 h-11 rounded-2xl ultra-glass border border-white/15 flex items-center justify-center text-white hover:border-cyan-400/50 hover:text-cyan-300 transition-all"
                >
                  <FiChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="absolute right-3 sm:right-5 z-40 w-11 h-11 rounded-2xl ultra-glass border border-white/15 flex items-center justify-center text-white hover:border-cyan-400/50 hover:text-cyan-300 transition-all"
                >
                  <FiChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Stage Selector Pills + Active Spec Trigger */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-2">
            <div className="flex flex-wrap items-center gap-2">
              {visibleProjects.map((p, i) => {
                const active = i === safeIdx;
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className={`px-3.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.18em] border transition-all duration-300 ${
                      active
                        ? "bg-cyan-400/15 border-cyan-400/45 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.18)]"
                        : "bg-slate-900/50 border-white/10 text-slate-400 hover:text-white hover:border-white/20"
                    }`}
                  >
                    0{i + 1} · {p.name.split(" ")[0]}
                  </button>
                );
              })}
            </div>

            {activeProject && (
              <button
                type="button"
                onClick={() => setSelectedProject(activeProject)}
                className="px-4 py-2 rounded-xl glass-card border border-fuchsia-400/30 text-[10px] font-black uppercase tracking-[0.2em] text-fuchsia-300 hover:bg-fuchsia-500/15 transition-all"
              >
                Inspect Active Spec
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleProjects.map((project, i) => (
            <motion.div
              key={project.name}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <ProjectCard
                project={project}
                index={projects.indexOf(project)}
                onInspect={setSelectedProject}
              />
            </motion.div>
          ))}
        </div>
      )}

      {/* Architecture Spec Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              transition={{ type: "spring", duration: 0.45 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[85vh] overflow-y-auto ultra-glass card-3d-edge border border-white/15 rounded-[2.5rem] p-7 sm:p-10 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close architecture spec"
                className="absolute top-6 right-6 p-2.5 rounded-2xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-all"
              >
                <FiX className="w-5 h-5" />
              </button>

              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-2.5 pr-12">
                  <span className="px-3 py-1 rounded-lg bg-fuchsia-500/15 border border-fuchsia-400/30 text-[10px] font-black uppercase tracking-[0.2em] text-fuchsia-300">
                    {selectedProject.category}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-cyan-400/10 border border-cyan-400/25 text-[10px] font-black uppercase tracking-[0.2em] text-cyan-300 flex items-center gap-1.5">
                    <FiLayers className="w-3 h-3" />
                    Architecture Spec
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                    {selectedProject.name}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-medium">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/10 flex flex-col gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400 flex items-center gap-1.5">
                    <FiCpu className="w-3.5 h-3.5" />
                    System Topology
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-200 font-space">
                    {selectedProject.architecture}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">
                    Engineering Highlights
                  </span>
                  <ul className="flex flex-col gap-2.5">
                    {selectedProject.engineeringHighlights.map((hl, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 font-medium leading-relaxed"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/25 flex flex-col gap-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-300 flex items-center gap-1.5">
                    <FiShield className="w-3.5 h-3.5" />
                    QA &amp; Reliability Focus
                  </span>
                  <span className="text-xs sm:text-sm text-slate-200 font-medium">
                    {selectedProject.qaFocus}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-black font-space uppercase tracking-wider px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white text-slate-950 font-black text-xs uppercase tracking-widest hover:bg-cyan-400 transition-colors"
                  >
                    <FiGithub className="w-4 h-4" />
                    <span>Open Repository</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default RecentProjects;
