import React, { useEffect, useRef, useState, useCallback } from "react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Navbar, { scrollToSection } from "./components/Navbar";
import Scene3D, { ENGINEERING_CONCEPTS } from "./components/Scene3D";
import SpatialRail from "./components/SpatialRail";
import ProfileCard from "./components/ProfileCard";
import Hero from "./components/Hero";
import RecentProjects from "./components/RecentProjects";
import TechStack from "./components/TechStack";
import PremiumTools from "./components/PremiumTools";
import GithubStats from "./components/GithubStats";
import DailyProgress from "./components/DailyProgress";
import LeetCodeSection from "./components/LeetCodeSection";
import BlogSection from "./components/BlogSection";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

function App() {
  const spotlightRef = useRef(null);
  const [exploreMode, setExploreMode] = useState(false);
  const [depthZ, setDepthZ] = useState(0);
  const [focusedConceptId, setFocusedConceptId] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty("--mouse-x", `${e.clientX}px`);
        spotlightRef.current.style.setProperty("--mouse-y", `${e.clientY}px`);
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useEffect(() => {
    if (!exploreMode) {
      setFocusedConceptId(null);
    }
  }, [exploreMode]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && exploreMode) {
        setExploreMode(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [exploreMode]);

  const handleNavigateFrom3D = useCallback((sectionId) => {
    setExploreMode(false);
    setTimeout(() => {
      scrollToSection(sectionId);
    }, 120);
  }, []);

  const activeConcept = ENGINEERING_CONCEPTS.find((c) => c.id === focusedConceptId);

  return (
    <div className="relative min-h-screen selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Persistent Interactive Three.js 3D World */}
      <Scene3D
        exploreMode={exploreMode}
        focusedConceptId={focusedConceptId}
        onNavigateSection={handleNavigateFrom3D}
        onDepthChange={setDepthZ}
      />

      {/* Background Grid Layers */}
      <div className="grid-stack">
        <div className="grid-stack grid-layer-1" />
        <div className="grid-stack grid-layer-2" />
      </div>

      {/* Creative Noise Overlay */}
      <div className="noise-overlay" />

      {/* Cursor spotlight lens tracking */}
      <div ref={spotlightRef} className="spotlight-lens" />

      {/* Sticky Top Navigation */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-[#020617] via-[#020617]/70 to-transparent pb-6 pointer-events-none">
        <div className="pointer-events-auto">
          <Navbar
            exploreMode={exploreMode}
            onToggleExplore={setExploreMode}
            depthZ={depthZ}
          />
        </div>
      </div>

      {/* Spatial Section Waypoint Rail */}
      {!exploreMode && <SpatialRail />}

      {/* 3D Orbit Engineering Concept Dock & Helper */}
      {exploreMode && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[94vw] max-w-3xl flex flex-col items-center gap-3 pointer-events-none">
          {activeConcept && (
            <div className="pointer-events-auto max-w-md px-5 py-3.5 rounded-2xl ultra-glass border border-white/15 shadow-2xl text-center flex flex-col gap-1">
              <span
                className="text-[9px] font-black uppercase tracking-[0.25em]"
                style={{ color: activeConcept.accent }}
              >
                {activeConcept.tag}
              </span>
              <span className="text-sm font-black uppercase tracking-tight text-white">
                {activeConcept.title}
              </span>
              <span className="text-xs text-slate-300 font-medium leading-relaxed">
                {activeConcept.summary}
              </span>
            </div>
          )}

          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 p-2 rounded-3xl ultra-glass border border-white/15 shadow-2xl">
            <button
              type="button"
              onClick={() => setFocusedConceptId(null)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                !focusedConceptId
                  ? "bg-cyan-400/20 text-cyan-300 border border-cyan-400/40"
                  : "text-slate-300 hover:text-white border border-transparent"
              }`}
            >
              Core Overview
            </button>
            {ENGINEERING_CONCEPTS.map((concept) => {
              const active = focusedConceptId === concept.id;
              return (
                <button
                  key={concept.id}
                  type="button"
                  onClick={() =>
                    setFocusedConceptId((prev) =>
                      prev === concept.id ? null : concept.id
                    )
                  }
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${
                    active
                      ? "bg-white/15 text-white border border-white/25"
                      : "text-slate-400 hover:text-white border border-transparent"
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: concept.accent }}
                  />
                  <span>{concept.title}</span>
                </button>
              );
            })}
          </div>

          <div className="px-4 py-1.5 rounded-full bg-slate-950/70 border border-white/10 text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 text-center">
            Drag to Orbit • Scroll to Zoom • Hover 3D Concepts • Click Beacons to Jump • Esc to Exit
          </div>
        </div>
      )}

      {/* Main Container */}
      <main
        id="home"
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-36 pb-16 md:pb-24 transition-all duration-700 ${
          exploreMode ? "opacity-0 scale-95 pointer-events-none select-none" : "opacity-100 scale-100"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Sticky 3D Profile Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-36 flex justify-center lg:justify-start">
            <ProfileCard />
          </div>

          {/* Right Column: Scrollable 3D-Layered Sections */}
          <div className="lg:col-span-8 flex flex-col gap-24 md:gap-32 mt-6 lg:mt-0">
            <Hero onEnterExplore={() => setExploreMode(true)} />

            <div id="portfolio" className="scroll-mt-36">
              <RecentProjects />
            </div>

            <div id="skills" className="scroll-mt-36">
              <TechStack />
            </div>

            <div id="tools" className="scroll-mt-36">
              <PremiumTools />
            </div>

            <div id="github" className="scroll-mt-36">
              <GithubStats />
            </div>

            <div id="progress" className="scroll-mt-36">
              <DailyProgress />
            </div>

            <div id="leetcode" className="scroll-mt-36">
              <LeetCodeSection />
            </div>

            <div id="blog" className="scroll-mt-36">
              <BlogSection />
            </div>

            <div id="contact" className="scroll-mt-36 font-semibold">
              <ContactForm />
            </div>

            <Footer />
          </div>
        </div>
      </main>

      {/* Vercel Analytics & Speed Insights */}
      <Analytics />
      <SpeedInsights />
    </div>
  );
}

export default App;
