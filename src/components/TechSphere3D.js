import React, { useEffect, useRef, useState } from "react";

const CATEGORY_COLORS = {
  frontend: "#22d3ee",
  backend: "#a855f7",
  qa: "#10b981",
  tools: "#f59e0b",
};

/**
 * Interactive 3D Fibonacci-sphere projection of the tech stack with drag-to-orbit inertia.
 */
const TechSphere3D = ({ techs, selectedCategory, activeTech, onSelectTech }) => {
  const containerRef = useRef(null);
  const rotRef = useRef({ x: 0.25, y: 0.4 });
  const velRef = useRef({ x: 0.0018, y: 0.0042 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const [projected, setProjected] = useState([]);

  // Precompute deterministic Fibonacci sphere unit coordinates
  const basePointsRef = useRef([]);
  if (basePointsRef.current.length !== techs.length) {
    const n = techs.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    basePointsRef.current = techs.map((tech, i) => {
      const y = 1 - (i / Math.max(n - 1, 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        tech,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      };
    });
  }

  useEffect(() => {
    let animId = 0;

    const tick = () => {
      animId = requestAnimationFrame(tick);

      if (!dragRef.current.active) {
        rotRef.current.x += velRef.current.x;
        rotRef.current.y += velRef.current.y;
        // Blend velocity gently back toward calm idle orbit
        velRef.current.x += (0.0014 - velRef.current.x) * 0.025;
        velRef.current.y += (0.0042 - velRef.current.y) * 0.025;
      }

      const rx = rotRef.current.x;
      const ry = rotRef.current.y;
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      const radius = 128;
      const perspective = 360;

      const nextPoints = basePointsRef.current.map((pt) => {
        // Rotate around Y then X
        const x1 = pt.x * cosY - pt.z * sinY;
        const z1 = pt.z * cosY + pt.x * sinY;
        const y2 = pt.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + pt.y * sinX;

        const px = x1 * radius;
        const py = y2 * radius;
        const pz = z2 * radius;

        const scale = perspective / (perspective - pz);
        const depthNorm = (z2 + 1) / 2; // 0 (back) .. 1 (front)

        return {
          tech: pt.tech,
          sx: px * scale,
          sy: py * scale,
          z: pz,
          scale: Math.max(0.58, Math.min(1.22, scale)),
          depthNorm,
        };
      });

      setProjected(nextPoints);
    };

    tick();
    return () => cancelAnimationFrame(animId);
  }, []);

  const handlePointerDown = (e) => {
    dragRef.current.active = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    if (e.currentTarget.setPointerCapture) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;

    const vy = dx * 0.0075;
    const vx = -dy * 0.0075;
    rotRef.current.y += vy;
    rotRef.current.x += vx;
    velRef.current.y = vy * 0.55;
    velRef.current.x = vx * 0.55;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative w-full h-[340px] sm:h-[360px] ultra-glass rounded-[2.5rem] border border-white/10 overflow-hidden select-none cursor-grab active:cursor-grabbing touch-none flex items-center justify-center"
    >
      {/* Subtle 3D Sphere Wireframe Rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-[260px] h-[260px] rounded-full border border-cyan-400/15 shadow-[0_0_60px_rgba(34,211,238,0.08)]" />
        <div
          className="absolute w-[260px] h-[260px] rounded-full border border-fuchsia-400/15"
          style={{ transform: "rotateX(70deg) rotateY(15deg)" }}
        />
        <div
          className="absolute w-[260px] h-[260px] rounded-full border border-white/10"
          style={{ transform: "rotateY(72deg) rotateX(18deg)" }}
        />
      </div>

      {/* Constellation Edges SVG */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full"
        viewBox="-200 -180 400 360"
      >
        {projected.map((a, i) =>
          projected.slice(i + 1).map((b, j) => {
            const dx = a.sx - b.sx;
            const dy = a.sy - b.sy;
            const dist = Math.hypot(dx, dy);
            if (dist > 115) return null;
            const avgDepth = (a.depthNorm + b.depthNorm) / 2;
            return (
              <line
                key={`${a.tech.icon}-${b.tech.icon}-${j}`}
                x1={a.sx}
                y1={a.sy}
                x2={b.sx}
                y2={b.sy}
                stroke="rgba(56, 189, 248, 0.25)"
                strokeWidth={0.8}
                strokeOpacity={0.12 + avgDepth * 0.35}
              />
            );
          })
        )}
      </svg>

      {/* Projected 3D Tech Nodes */}
      <div className="relative w-0 h-0">
        {projected.map((pt) => {
          const matchesFilter =
            selectedCategory === "all" || pt.tech.category === selectedCategory;
          const isSelected = activeTech?.icon === pt.tech.icon;
          const accent = CATEGORY_COLORS[pt.tech.category] || "#22d3ee";
          const opacity = matchesFilter
            ? 0.32 + pt.depthNorm * 0.68
            : 0.12 + pt.depthNorm * 0.14;

          return (
            <button
              key={pt.tech.icon}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectTech && onSelectTech(pt.tech);
              }}
              style={{
                transform: `translate(-50%, -50%) translate3d(${pt.sx}px, ${pt.sy}px, 0) scale(${
                  isSelected ? pt.scale * 1.18 : pt.scale
                })`,
                zIndex: Math.round(pt.depthNorm * 100),
                opacity,
              }}
              className={`absolute left-0 top-0 flex items-center gap-2 px-3 py-1.5 rounded-2xl border backdrop-blur-md transition-colors duration-200 ${
                isSelected
                  ? "bg-slate-900/95 border-cyan-400 text-white shadow-[0_0_24px_rgba(34,211,238,0.45)]"
                  : matchesFilter
                  ? "bg-slate-950/75 border-white/15 text-slate-200 hover:border-cyan-400/60"
                  : "bg-slate-950/40 border-white/5 text-slate-500"
              }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: accent, boxShadow: `0 0 8px ${accent}` }}
              />
              <img
                src={`https://skillicons.dev/icons?i=${pt.tech.icon}`}
                alt={pt.tech.name}
                className="w-5 h-5 rounded pointer-events-none"
              />
              <span className="text-[10px] font-black uppercase tracking-wider whitespace-nowrap">
                {pt.tech.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Top / Bottom Telemetry Hints */}
      <div className="pointer-events-none absolute top-4 left-5 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.25em] text-cyan-400/80">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        3D Skill Sphere
      </div>
      <div className="pointer-events-none absolute bottom-4 right-5 text-[9px] font-black uppercase tracking-[0.2em] text-slate-500">
        Drag to Orbit • Click Node
      </div>
    </div>
  );
};

export default TechSphere3D;
