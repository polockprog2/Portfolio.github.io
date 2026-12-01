import React from "react";
import { motion } from "framer-motion";
import Card3D from "./Card3D";
import SectionHeader from "./SectionHeader";

const tools = [
  {
    name: "VS Code",
    description: "A high-performance IDE utilized for scalable development and system orchestration.",
    icon: "https://skillicons.dev/icons?i=vscode"
  },
  {
    name: "Figma",
    description: "Collaborative design platform used to engineer high-fidelity user experiences and prototypes.",
    icon: "https://skillicons.dev/icons?i=figma"
  },
  {
    name: "Postman",
    description: "Industry-standard API testing laboratory for validating integration reliability and performance.",
    icon: "https://skillicons.dev/icons?i=postman"
  },
  {
    name: "Docker",
    description: "Containerization infrastructure for ensuring environment consistency and deployment agility.",
    icon: "https://skillicons.dev/icons?i=docker"
  },
  {
    name: "AWS",
    description: "Cloud-native infrastructure for architecting resilient and highly-available global services.",
    icon: "https://skillicons.dev/icons?i=aws"
  },
  {
    name: "Linux",
    description: "A robust kernel-based operating system used for low-level system performance and stability.",
    icon: "https://skillicons.dev/icons?i=linux"
  }
];

const PremiumTools = () => {
  return (
    <section className="flex flex-col gap-10">
      <SectionHeader
        index="03"
        eyebrow="Daily Workflow"
        title="Favorite Tools"
        accentClass="bg-yellow-400"
        description="Core engineering, design, API testing, and cloud infrastructure tools powering every build."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card3D
              maxTilt={11}
              scaleOnHover={1.03}
              className="group flex flex-col gap-4 p-6 glass-card card-3d-edge rounded-3xl border border-white/10 hover:border-yellow-400/35 transition-colors duration-500"
            >
              <div
                style={{ transform: "translateZ(28px)" }}
                className="w-12 h-12 ultra-glass rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-yellow-400/50 transition-colors shadow-lg"
              >
                <img src={tool.icon} alt={tool.name} className="w-7 h-7" />
              </div>
              <div style={{ transform: "translateZ(18px)" }} className="flex flex-col gap-1">
                <div className="text-lg font-black text-white group-hover:text-yellow-400 transition-colors">{tool.name}</div>
                <div className="text-xs text-slate-400 font-medium leading-relaxed">{tool.description}</div>
              </div>
            </Card3D>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PremiumTools;
