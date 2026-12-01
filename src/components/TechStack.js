import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TechSphere3D from "./TechSphere3D";
import Card3D from "./Card3D";
import SectionHeader from "./SectionHeader";

const categories = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "qa", label: "QA & Testing" },
  { id: "tools", label: "AI & DevOps" },
];

const techs = [
  { name: "React", icon: "react", category: "frontend", color: "hover:border-cyan-400/40", detail: "Component architecture, hooks & interactive UI systems" },
  { name: "JavaScript", icon: "js", category: "frontend", color: "hover:border-yellow-400/40", detail: "ES6+ async orchestration, DOM & WebGL integrations" },
  { name: "HTML5", icon: "html", category: "frontend", color: "hover:border-orange-500/40", detail: "Semantic markup, accessibility & canvas pipelines" },
  { name: "CSS3", icon: "css", category: "frontend", color: "hover:border-blue-500/40", detail: "3D transforms, glassmorphism & responsive systems" },
  { name: "Python", icon: "python", category: "backend", color: "hover:border-blue-400/40", detail: "Automation scripting, APIs & ML model workflows" },
  { name: "Django", icon: "django", category: "backend", color: "hover:border-green-400/40", detail: "Enterprise REST backends, auth & ORM modeling" },
  { name: ".NET", icon: "dotnet", category: "backend", color: "hover:border-purple-600/40", detail: "Scalable services & enterprise web systems" },
  { name: "MySQL", icon: "mysql", category: "backend", color: "hover:border-blue-300/40", detail: "Relational schema design & query optimization" },
  { name: "Java", icon: "java", category: "backend", color: "hover:border-red-500/40", detail: "Object-oriented systems & Selenium test runners" },
  { name: "Selenium", icon: "selenium", category: "qa", color: "hover:border-emerald-400/40", detail: "Cross-browser E2E automation & regression suites" },
  { name: "Postman", icon: "postman", category: "qa", color: "hover:border-orange-400/40", detail: "API contract testing & automated Newman pipelines" },
  { name: "TensorFlow", icon: "tensorflow", category: "tools", color: "hover:border-orange-500/40", detail: "Neural networks & intelligent data workflows" },
  { name: "Docker", icon: "docker", category: "tools", color: "hover:border-blue-500/40", detail: "Containerized builds & reproducible CI environments" },
  { name: "Git", icon: "git", category: "tools", color: "hover:border-orange-600/40", detail: "Branching workflows, code review & release hygiene" },
];

const TechStack = () => {
  const [selectedCat, setSelectedCat] = useState("all");
  const [activeTech, setActiveTech] = useState(techs[0]);

  const filteredTechs =
    selectedCat === "all"
      ? techs
      : techs.filter((t) => t.category === selectedCat);

  const handleSelectCat = (catId) => {
    setSelectedCat(catId);
    if (catId !== "all") {
      const firstMatch = techs.find((t) => t.category === catId);
      if (firstMatch) setActiveTech(firstMatch);
    }
  };

  const filterTabs = (
    <div className="flex flex-wrap gap-1.5 bg-slate-900/70 p-1.5 rounded-2xl border border-white/10 w-fit">
      {categories.map((cat) => {
        const isActive = selectedCat === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => handleSelectCat(cat.id)}
            className={`relative px-3.5 py-2 text-xs font-black uppercase tracking-wider rounded-xl transition-all duration-300 ${
              isActive ? "text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="active-tech-pill"
                className="absolute inset-0 bg-white/10 rounded-xl border border-white/15"
                transition={{ type: "spring", bounce: 0.15, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{cat.label}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <section className="flex flex-col gap-10">
      <SectionHeader
        index="02"
        eyebrow="Interactive Skill Matrix"
        title="Technical Arsenal"
        accentClass="bg-rose-500"
        description={
          <>
            Showcasing a curated ecosystem of technologies optimized for{" "}
            <span className="text-white">enterprise-grade performance</span> and{" "}
            <span className="text-white">seamless user experiences</span>.
          </>
        }
        action={filterTabs}
      />

      {/* Interactive 3D Skill Sphere + Selected Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7">
          <TechSphere3D
            techs={techs}
            selectedCategory={selectedCat}
            activeTech={activeTech}
            onSelectTech={setActiveTech}
          />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-5 ultra-glass card-3d-edge rounded-[2.5rem] p-8 border border-white/10">
          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-400">
              Selected Node Telemetry
            </span>
            {activeTech && (
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-950/70 border border-white/10 flex items-center justify-center shrink-0">
                  <img
                    src={`https://skillicons.dev/icons?i=${activeTech.icon}`}
                    alt={activeTech.name}
                    className="w-10 h-10"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                    {activeTech.name}
                  </h3>
                  <span className="text-[10px] font-black uppercase tracking-[0.25em] text-fuchsia-400">
                    {categories.find((c) => c.id === activeTech.category)?.label}
                  </span>
                </div>
              </div>
            )}
            <p className="text-sm text-slate-300 font-medium leading-relaxed">
              {activeTech?.detail}
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
            <span>{filteredTechs.length} Active Nodes</span>
            <span className="text-cyan-400">3D Projected Lattice</span>
          </div>
        </div>
      </div>

      <motion.div
        layout
        className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-4 sm:gap-5"
      >
        <AnimatePresence mode="popLayout">
          {filteredTechs.map((tech) => {
            const isSelected = activeTech?.icon === tech.icon;
            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                key={tech.icon}
              >
                <Card3D
                  maxTilt={14}
                  scaleOnHover={1.06}
                  onClick={() => setActiveTech(tech)}
                  className={`group cursor-pointer flex flex-col items-center justify-center p-5 glass-card card-3d-edge rounded-3xl transition-colors duration-300 ${
                    isSelected
                      ? "border-cyan-400/50 bg-cyan-400/10"
                      : `border-white/5 ${tech.color}`
                  }`}
                >
                  <img
                    style={{ transform: "translateZ(20px)" }}
                    src={`https://skillicons.dev/icons?i=${tech.icon}`}
                    alt={tech.name}
                    className={`w-10 h-10 transition-all duration-500 drop-shadow-2xl ${
                      isSelected
                        ? "grayscale-0 scale-110"
                        : "grayscale group-hover:grayscale-0 group-hover:scale-110"
                    }`}
                  />
                  <span
                    style={{ transform: "translateZ(12px)" }}
                    className="mt-3 text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-white transition-colors text-center"
                  >
                    {tech.name}
                  </span>
                </Card3D>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default TechStack;
