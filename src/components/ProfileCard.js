import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useSpring, useTransform } from "framer-motion";
import profileImg from "../assets/pink.jpg";
import { FiLinkedin, FiMail, FiGithub, FiBriefcase, FiCode, FiCopy, FiCheck } from "react-icons/fi";

const EMAIL = "samirislampolock18@gmail.com";

const socials = [
  {
    href: "https://www.linkedin.com/in/samir-islam-polock-5a304a238",
    icon: <FiLinkedin className="w-5 h-5" />,
    label: "LinkedIn",
    color: "group-hover:text-cyan-400",
    bg: "group-hover:bg-cyan-400/10",
  },
  {
    href: "https://github.com/polockprog2",
    icon: <FiGithub className="w-5 h-5" />,
    label: "GitHub",
    color: "group-hover:text-white",
    bg: "group-hover:bg-white/10",
  },
  {
    href: `mailto:${EMAIL}`,
    icon: <FiMail className="w-5 h-5" />,
    label: "Email",
    color: "group-hover:text-rose-400",
    bg: "group-hover:bg-rose-400/10",
  },
];

const ProfileCard = () => {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const springConfig = { stiffness: 140, damping: 22 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);
  const glareX = useSpring(50, springConfig);
  const glareY = useSpring(50, springConfig);

  const rotateX = useTransform(y, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-10, 10]);
  const glare = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, rgba(34, 211, 238, 0.16), rgba(168, 85, 247, 0.08) 45%, transparent 75%)`;

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    x.set(px - 0.5);
    y.set(py - 0.5);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  return (
    <div style={{ perspective: 1200 }} className="w-full max-w-[360px]">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="w-full relative group will-change-transform"
      >
        {/* High-End Glow Backlight */}
        <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/15 via-fuchsia-500/15 to-cyan-500/15 rounded-[3rem] blur-3xl opacity-40 group-hover:opacity-100 transition-opacity duration-700" />

        <div
          style={{ transformStyle: "preserve-3d" }}
          className="relative ultra-glass card-3d-edge rounded-[3rem] p-8 sm:p-9 flex flex-col items-center border border-white/10 backdrop-blur-3xl group-hover:border-cyan-400/30 transition-colors duration-500"
        >
          {/* Dynamic Specular Sheen */}
          <motion.div
            aria-hidden="true"
            style={{ background: glare }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 rounded-[inherit] pointer-events-none z-30 mix-blend-screen"
          />

          {/* Glossy Overlay */}
          <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/5 to-transparent pointer-events-none opacity-50" />

          {/* Profile Image with 3D Orbital Layers */}
          <div
            style={{ transform: "translateZ(48px)", transformStyle: "preserve-3d" }}
            className="relative w-44 h-44 mb-10"
          >
            <div className="absolute inset-[-15px] border-[0.5px] border-dashed border-cyan-500/30 rounded-full animate-[spin_30s_linear_infinite]" />
            <div className="absolute inset-[-15px] border-t-[1.5px] border-cyan-400/50 rounded-full animate-[spin_4s_linear_infinite]" />
            <div className="absolute inset-[-22px] border border-fuchsia-500/25 rounded-full animate-orbit-3d pointer-events-none" />

            <div className="w-full h-full rounded-full overflow-hidden border-[4px] border-white/10 p-1.5 bg-slate-950 group-hover:border-cyan-400/30 transition-all duration-700 shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
              <img
                src={profileImg}
                alt="Samir Islam Polock"
                className="object-cover w-full h-full rounded-full transition-transform duration-1000 group-hover:scale-110"
              />
            </div>

            <div
              style={{ transform: "translateZ(24px)" }}
              className="absolute bottom-2 right-2 ultra-glass border border-white/15 px-3.5 py-1.5 rounded-full flex items-center gap-2 shadow-2xl"
            >
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
              <span className="text-[10px] font-black tracking-[0.2em] text-white uppercase">
                Active
              </span>
            </div>
          </div>

          {/* Profile Content with Depth */}
          <div
            style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
            className="flex flex-col items-center text-center gap-6 w-full"
          >
            <div className="flex flex-col gap-2">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-none uppercase drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]">
                SAMIR{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent italic">
                  ISLAM
                </span>
              </h2>
              <div className="flex items-center justify-center gap-3.5 text-[11px] font-black tracking-[0.35em] uppercase text-slate-300">
                <span className="flex items-center gap-1.5">
                  <FiBriefcase className="w-3.5 h-3.5 text-cyan-400" />
                  Frontend
                </span>
                <span className="w-1 h-1 bg-slate-600 rounded-full" />
                <span className="flex items-center gap-1.5">
                  <FiCode className="w-3.5 h-3.5 text-rose-400" />
                  QA
                </span>
              </div>
            </div>

            <p className="text-slate-300 text-sm font-medium leading-relaxed px-2 opacity-90 group-hover:opacity-100 transition-opacity">
              Specializing in building{" "}
              <span className="text-white font-semibold">pixel-perfect interfaces</span> and ensuring software reliability through{" "}
              <span className="text-white font-semibold">QA automation</span>.
            </p>

            <div style={{ transform: "translateZ(14px)" }} className="flex flex-wrap justify-center gap-2">
              {["React", "Django", "AI", "QA"].map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-black font-space tracking-widest uppercase px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 group-hover:text-cyan-300 group-hover:bg-cyan-400/10 group-hover:border-cyan-400/25 transition-all duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Quick Copy Email Action */}
            <button
              type="button"
              onClick={handleCopyEmail}
              style={{ transform: "translateZ(20px)" }}
              className="w-full flex items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-slate-950/55 border border-white/10 hover:border-cyan-400/35 text-[11px] font-bold text-slate-300 hover:text-white transition-all"
            >
              <span className="truncate font-space">{EMAIL}</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-cyan-400 shrink-0">
                {copied ? (
                  <>
                    <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>

            <div style={{ transform: "translateZ(26px)" }} className="flex gap-4">
              {socials.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-3.5 rounded-2xl glass-card border-white/10 group-hover:border-white/20 transition-all duration-300 ${s.color} ${s.bg}`}
                  aria-label={s.label}
                  title={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfileCard;
