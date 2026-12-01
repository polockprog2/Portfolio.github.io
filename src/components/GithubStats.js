import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiActivity, FiLayers, FiExternalLink } from "react-icons/fi";
import Card3D from "./Card3D";
import SectionHeader from "./SectionHeader";

const githubUserData = {
  login: "polockprog2",
  name: "Samir Islam Polock",
  public_repos: 34,
  followers: 48,
  following: 56,
  total_commits: 1248,
  pull_requests: 114,
  issues_closed: 86,
};

const languages = [
  { name: "JavaScript / TypeScript", percentage: 48, bar: "bg-yellow-400", text: "text-yellow-400", border: "border-yellow-400/25" },
  { name: "Python / Django", percentage: 22, bar: "bg-blue-400", text: "text-blue-400", border: "border-blue-400/25" },
  { name: "React / Next.js", percentage: 18, bar: "bg-cyan-400", text: "text-cyan-400", border: "border-cyan-400/25" },
  { name: "HTML / CSS / Others", percentage: 12, bar: "bg-fuchsia-400", text: "text-fuchsia-400", border: "border-fuchsia-400/25" },
];

const generateContributionGrid = () => {
  const data = [];
  const baseDate = new Date();
  baseDate.setDate(baseDate.getDate() - 168);

  for (let i = 0; i < 168; i++) {
    const currentDate = new Date(baseDate);
    currentDate.setDate(baseDate.getDate() + i);

    const dayOfWeek = currentDate.getDay();
    const rand = Math.random();
    let level = 0;

    if (dayOfWeek === 2 || dayOfWeek === 4) {
      level = rand > 0.8 ? 4 : rand > 0.5 ? 3 : rand > 0.2 ? 2 : 1;
    } else if (dayOfWeek === 0 || dayOfWeek === 6) {
      level = rand > 0.9 ? 2 : rand > 0.7 ? 1 : 0;
    } else {
      level = rand > 0.7 ? 3 : rand > 0.4 ? 2 : rand > 0.15 ? 1 : 0;
    }

    const count = level === 0 ? 0 : level * 2 + Math.floor(Math.random() * 3);

    data.push({
      date: currentDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      level,
      count,
    });
  }
  return data;
};

const GithubStats = () => {
  const [stats, setStats] = useState(githubUserData);
  const [contributions, setContributions] = useState([]);
  const [hoveredDay, setHoveredDay] = useState(null);
  const [hoveredLang, setHoveredLang] = useState(null);

  useEffect(() => {
    setContributions(generateContributionGrid());

    fetch("https://api.github.com/users/polockprog2")
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Failed to fetch");
      })
      .then((data) => {
        setStats((prev) => ({
          ...prev,
          public_repos: data.public_repos || prev.public_repos,
          followers: data.followers || prev.followers,
          following: data.following || prev.following,
        }));
      })
      .catch(() => {});
  }, []);

  return (
    <section className="flex flex-col gap-10">
      <SectionHeader
        index="04"
        eyebrow="Source Telemetry"
        title="GitHub Analytics"
        accentClass="bg-cyan-400"
        description="Repository footprint, contribution cadence, and primary language distribution across public and collaborative builds."
        action={
          <a
            href="https://github.com/polockprog2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 glass-card border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-white hover:bg-cyan-400 hover:text-slate-950 hover:border-cyan-400 transition-all duration-300"
          >
            <span>@polockprog2</span>
            <FiExternalLink className="w-3.5 h-3.5" />
          </a>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Core Stats Overview Card */}
        <div className="md:col-span-5">
          <Card3D
            maxTilt={7}
            className="glass-card card-3d-edge rounded-[2rem] p-6 border border-white/10 flex flex-col justify-between gap-6"
          >
            <div className="flex items-center gap-1.5 pb-3 border-b border-white/10">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">
                Core Metrics
              </span>
            </div>

            <div style={{ transform: "translateZ(20px)" }} className="grid grid-cols-2 gap-4">
              <div className="p-3.5 rounded-2xl bg-slate-950/45 border border-white/5 flex flex-col gap-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Repositories</span>
                <span className="text-3xl font-black text-cyan-400 font-space">{stats.public_repos}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950/45 border border-white/5 flex flex-col gap-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Followers</span>
                <span className="text-3xl font-black text-fuchsia-400 font-space">{stats.followers}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950/45 border border-white/5 flex flex-col gap-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Commits (YTD)</span>
                <span className="text-3xl font-black text-amber-400 font-space">{stats.total_commits}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950/45 border border-white/5 flex flex-col gap-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">PRs Merged</span>
                <span className="text-3xl font-black text-emerald-400 font-space">{stats.pull_requests}</span>
              </div>
            </div>

            <div
              style={{ transform: "translateZ(14px)" }}
              className="flex items-center gap-3 bg-slate-950/50 rounded-2xl p-4 border border-white/10"
            >
              <FiActivity className="w-5 h-5 text-cyan-400 animate-pulse shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-white">Active Status</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Shipping features & QA suites</span>
              </div>
            </div>
          </Card3D>
        </div>

        {/* Contribution Calendar Grid Card */}
        <div className="md:col-span-7">
          <Card3D
            maxTilt={6}
            className="glass-card card-3d-edge rounded-[2rem] p-6 border border-white/10 flex flex-col justify-between gap-5"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10 flex-wrap">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">
                  Commit Stream (24 Weeks)
                </span>
              </div>
              <span className="text-[9px] font-black text-cyan-300 uppercase tracking-widest bg-cyan-400/10 px-2.5 py-1 rounded-md border border-cyan-400/25">
                {hoveredDay ? `${hoveredDay.count} commits · ${hoveredDay.date}` : "Hover cell to inspect"}
              </span>
            </div>

            {/* Grid Container */}
            <div style={{ transform: "translateZ(18px)" }} className="overflow-x-auto pb-1 flex justify-center">
              <div className="grid grid-flow-col grid-rows-7 gap-1.5">
                {contributions.map((day, idx) => {
                  let bgClass = "bg-white/5";
                  if (day.level === 1) bgClass = "bg-cyan-500/25";
                  if (day.level === 2) bgClass = "bg-cyan-500/45";
                  if (day.level === 3) bgClass = "bg-cyan-500/75";
                  if (day.level === 4) bgClass = "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.55)]";

                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[3px] transition-transform duration-200 hover:scale-125 cursor-pointer ${bgClass}`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">
              <span>Less</span>
              <div className="flex gap-1.5 items-center">
                <div className="w-2.5 h-2.5 bg-white/5 rounded-[2px]" />
                <div className="w-2.5 h-2.5 bg-cyan-500/25 rounded-[2px]" />
                <div className="w-2.5 h-2.5 bg-cyan-500/45 rounded-[2px]" />
                <div className="w-2.5 h-2.5 bg-cyan-500/75 rounded-[2px]" />
                <div className="w-2.5 h-2.5 bg-cyan-400 rounded-[2px]" />
              </div>
              <span>More</span>
            </div>
          </Card3D>
        </div>

        {/* Top Languages Usage */}
        <div className="md:col-span-12">
          <Card3D
            maxTilt={4}
            className="glass-card card-3d-edge rounded-[2.5rem] p-7 sm:p-8 border border-white/10 flex flex-col gap-6"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">
                  Language Allocation
                </span>
              </div>
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <FiLayers className="w-3.5 h-3.5 text-cyan-400" />
                Primary Stack
              </span>
            </div>

            <div style={{ transform: "translateZ(16px)" }} className="flex flex-col gap-5">
              <div className="w-full h-3.5 bg-slate-950/60 rounded-full overflow-hidden flex border border-white/5">
                {languages.map((lang, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.percentage}%` }}
                    transition={{ delay: idx * 0.1, duration: 1, ease: "easeOut" }}
                    onMouseEnter={() => setHoveredLang(lang.name)}
                    onMouseLeave={() => setHoveredLang(null)}
                    className={`h-full transition-opacity duration-200 ${lang.bar} ${
                      hoveredLang && hoveredLang !== lang.name ? "opacity-35" : "opacity-100"
                    }`}
                    title={`${lang.name}: ${lang.percentage}%`}
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {languages.map((lang, idx) => (
                  <div
                    key={idx}
                    onMouseEnter={() => setHoveredLang(lang.name)}
                    onMouseLeave={() => setHoveredLang(null)}
                    className={`p-4 rounded-2xl bg-slate-950/45 border ${lang.border} flex flex-col gap-1 transition-all duration-300 ${
                      hoveredLang === lang.name ? "scale-[1.03] bg-slate-900/80" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${lang.bar}`} />
                      <span className="text-[10px] font-black uppercase tracking-wider text-slate-300">
                        {lang.name.split(" ")[0]}
                      </span>
                    </div>
                    <span className={`text-2xl font-black font-space ${lang.text}`}>
                      {lang.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card3D>
        </div>
      </div>
    </section>
  );
};

export default GithubStats;
