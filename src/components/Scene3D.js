import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const WAYPOINTS = [
  { id: "home", label: "Core Nexus", color: 0x22d3ee, pos: [2.6, 0.5, -1.5] },
  { id: "portfolio", label: "Featured Work", color: 0xd946ef, pos: [-3.2, 1.2, -13] },
  { id: "progress", label: "Daily Telemetry", color: 0x38bdf8, pos: [3.0, -0.4, -24] },
  { id: "leetcode", label: "Algorithm Matrix", color: 0xf59e0b, pos: [-2.8, 1.0, -35] },
  { id: "blog", label: "Engineering Logs", color: 0xf43f5e, pos: [2.6, 0.8, -46] },
  { id: "contact", label: "Signal Uplink", color: 0x10b981, pos: [0, 0.6, -56] },
];

export const ENGINEERING_CONCEPTS = [
  {
    id: "git-flow",
    title: "Git Branch & Merge",
    tag: "Version Control",
    summary: "Isolated feature branches converging cleanly into main via reviewed pull requests.",
    accent: "#a855f7",
  },
  {
    id: "cicd-ring",
    title: "CI/CD Pipeline",
    tag: "Automation",
    summary: "Continuous build, automated test gates, container packaging, and zero-downtime deploy.",
    accent: "#f59e0b",
  },
  {
    id: "db-cluster",
    title: "Database Stack",
    tag: "Persistence",
    summary: "Normalized schemas, indexed queries, and resilient relational state synchronization.",
    accent: "#38bdf8",
  },
  {
    id: "container-grid",
    title: "Container Matrix",
    tag: "DevOps",
    summary: "Reproducible Dockerized workloads keeping dev, QA, and production identical.",
    accent: "#22d3ee",
  },
  {
    id: "qa-shield",
    title: "QA Guard Shield",
    tag: "Quality Assurance",
    summary: "End-to-end Selenium & Cypress assertions protecting critical user flows.",
    accent: "#10b981",
  },
  {
    id: "code-brackets",
    title: "Syntax & API Stream",
    tag: "Frontend + REST",
    summary: "Clean component abstractions exchanging typed JSON payloads at low latency.",
    accent: "#f43f5e",
  },
];

function createSoftParticleTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.85)");
  grad.addColorStop(0.6, "rgba(56,189,248,0.25)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

function buildCodeBracketsMesh() {
  const group = new THREE.Group();
  const barMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xf43f5e,
    emissiveIntensity: 0.5,
    metalness: 0.7,
    roughness: 0.2,
  });
  const barGeo = new THREE.BoxGeometry(0.09, 0.42, 0.09);

  // Left "<"
  const lTop = new THREE.Mesh(barGeo, barMat);
  lTop.position.set(-0.46, 0.12, 0);
  lTop.rotation.z = -0.65;
  const lBot = new THREE.Mesh(barGeo, barMat);
  lBot.position.set(-0.46, -0.12, 0);
  lBot.rotation.z = 0.65;

  // Center "/"
  const slashGeo = new THREE.BoxGeometry(0.08, 0.65, 0.08);
  const slashMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x22d3ee,
    emissiveIntensity: 0.6,
    metalness: 0.8,
    roughness: 0.2,
  });
  const slash = new THREE.Mesh(slashGeo, slashMat);
  slash.rotation.z = -0.32;

  // Right ">"
  const rTop = new THREE.Mesh(barGeo, barMat);
  rTop.position.set(0.46, 0.12, 0);
  rTop.rotation.z = 0.65;
  const rBot = new THREE.Mesh(barGeo, barMat);
  rBot.position.set(0.46, -0.12, 0);
  rBot.rotation.z = -0.65;

  group.add(lTop, lBot, slash, rTop, rBot);
  return group;
}

function buildDatabaseStackMesh() {
  const group = new THREE.Group();
  const discGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.14, 24);
  const discMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.35,
    metalness: 0.85,
    roughness: 0.2,
  });
  const ringGeo = new THREE.TorusGeometry(0.44, 0.018, 10, 36);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.75,
  });

  [-0.24, 0, 0.24].forEach((y) => {
    const disc = new THREE.Mesh(discGeo, discMat);
    disc.position.y = y;
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    group.add(disc, ring);
  });
  return group;
}

function buildContainerMatrixMesh() {
  const group = new THREE.Group();
  const miniGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2);
  const cubes = [];
  const positions = [
    [-0.14, -0.14, -0.14],
    [0.14, -0.14, -0.14],
    [-0.14, 0.14, -0.14],
    [0.14, 0.14, -0.14],
    [-0.14, -0.14, 0.14],
    [0.14, -0.14, 0.14],
    [-0.14, 0.14, 0.14],
    [0.14, 0.14, 0.14],
  ];

  positions.forEach((p, idx) => {
    const mat = new THREE.MeshStandardMaterial({
      color: idx % 2 === 0 ? 0x22d3ee : 0x0ea5e9,
      emissive: 0x06b6d4,
      emissiveIntensity: idx % 3 === 0 ? 0.55 : 0.25,
      metalness: 0.75,
      roughness: 0.25,
    });
    const cube = new THREE.Mesh(miniGeo, mat);
    cube.position.set(p[0], p[1], p[2]);
    cube.userData.basePos = new THREE.Vector3(p[0], p[1], p[2]);
    group.add(cube);
    cubes.push(cube);
  });

  const cage = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.76, 0.76),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    })
  );
  group.add(cage);
  group.userData.cubes = cubes;
  return group;
}

function buildQaShieldMesh() {
  const group = new THREE.Group();
  const outer = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.46, 0),
    new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    })
  );
  const inner = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.24, 0),
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0.65,
      metalness: 0.7,
      roughness: 0.2,
    })
  );
  const guardRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.02, 10, 48),
    new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.45,
    })
  );
  guardRing.rotation.x = Math.PI / 3;
  group.add(outer, inner, guardRing);
  return group;
}

function buildGitFlowMesh() {
  const group = new THREE.Group();

  const mainCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.7, -0.25, 0),
    new THREE.Vector3(-0.2, -0.25, 0),
    new THREE.Vector3(0.3, -0.25, 0),
    new THREE.Vector3(0.75, -0.25, 0),
  ]);
  const featureCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.4, -0.25, 0),
    new THREE.Vector3(-0.1, 0.28, 0.16),
    new THREE.Vector3(0.25, 0.28, 0.16),
    new THREE.Vector3(0.55, -0.25, 0),
  ]);

  const mainLine = new THREE.Mesh(
    new THREE.TubeGeometry(mainCurve, 24, 0.028, 8, false),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee })
  );
  const featureLine = new THREE.Mesh(
    new THREE.TubeGeometry(featureCurve, 28, 0.025, 8, false),
    new THREE.MeshBasicMaterial({ color: 0xa855f7 })
  );
  group.add(mainLine, featureLine);

  const commitGeo = new THREE.SphereGeometry(0.075, 12, 12);
  const mainCommitMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
  const featCommitMat = new THREE.MeshBasicMaterial({ color: 0xe879f9 });

  [-0.65, -0.4, 0.15, 0.55].forEach((x) => {
    const c = new THREE.Mesh(commitGeo, mainCommitMat);
    c.position.set(x, -0.25, 0);
    group.add(c);
  });

  [
    [-0.1, 0.28, 0.16],
    [0.25, 0.28, 0.16],
  ].forEach((p) => {
    const c = new THREE.Mesh(commitGeo, featCommitMat);
    c.position.set(p[0], p[1], p[2]);
    group.add(c);
  });

  const pulse = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  group.add(pulse);
  group.userData.featureCurve = featureCurve;
  group.userData.pulse = pulse;
  return group;
}

function buildCicdPipelineMesh() {
  const group = new THREE.Group();
  const track = new THREE.Mesh(
    new THREE.TorusGeometry(0.58, 0.022, 12, 48),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.65 })
  );
  group.add(track);

  const stages = [
    { geo: new THREE.BoxGeometry(0.18, 0.18, 0.18), color: 0xfbbf24 }, // Build
    { geo: new THREE.OctahedronGeometry(0.13, 0), color: 0x34d399 }, // Test
    { geo: new THREE.TetrahedronGeometry(0.14, 0), color: 0x38bdf8 }, // Verify
    { geo: new THREE.ConeGeometry(0.12, 0.24, 6), color: 0xd946ef }, // Deploy
  ];

  stages.forEach((s, idx) => {
    const angle = (idx / stages.length) * Math.PI * 2;
    const node = new THREE.Mesh(
      s.geo,
      new THREE.MeshStandardMaterial({
        color: s.color,
        emissive: s.color,
        emissiveIntensity: 0.6,
        metalness: 0.6,
        roughness: 0.2,
      })
    );
    node.position.set(Math.cos(angle) * 0.58, Math.sin(angle) * 0.58, 0);
    group.add(node);
  });

  return group;
}

const Scene3D = ({
  exploreMode = false,
  focusedConceptId = null,
  onNavigateSection,
  onDepthChange,
}) => {
  const mountRef = useRef(null);
  const exploreRef = useRef(exploreMode);
  const focusedRef = useRef(focusedConceptId);
  const onNavRef = useRef(onNavigateSection);
  const onDepthRef = useRef(onDepthChange);
  const [webglSupported, setWebglSupported] = useState(true);
  const [hoveredBeacon, setHoveredBeacon] = useState(null);
  const [hoveredConcept, setHoveredConcept] = useState(null);

  useEffect(() => {
    exploreRef.current = exploreMode;
    if (!exploreMode) {
      setHoveredBeacon(null);
      setHoveredConcept(null);
    }
  }, [exploreMode]);

  useEffect(() => {
    focusedRef.current = focusedConceptId;
  }, [focusedConceptId]);

  useEffect(() => {
    onNavRef.current = onNavigateSection;
    onDepthRef.current = onDepthChange;
  }, [onNavigateSection, onDepthChange]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch (e) {
      setWebglSupported(false);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020617, 0.022);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 180);
    camera.position.set(0, 0.8, 9);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = true;
    controls.minDistance = 3;
    controls.maxDistance = 48;
    controls.enabled = exploreRef.current;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.85);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x22d3ee, 4.8, 48);
    cyanLight.position.set(5, 4, 5);
    scene.add(cyanLight);

    const fuchsiaLight = new THREE.PointLight(0xd946ef, 4.0, 50);
    fuchsiaLight.position.set(-6, -2, -14);
    scene.add(fuchsiaLight);

    const rimLight = new THREE.DirectionalLight(0xe2e8f0, 1.2);
    rimLight.position.set(2, 10, 6);
    scene.add(rimLight);

    // 1. Hero Holographic Gyroscope Core + Engineering Concept Orbit System
    const heroGroup = new THREE.Group();
    heroGroup.position.set(2.8, 0.4, -1.5);
    scene.add(heroGroup);

    const coreGeo = new THREE.OctahedronGeometry(1.05, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.18,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    heroGroup.add(coreMesh);

    const shellGeo = new THREE.IcosahedronGeometry(1.6, 1);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    heroGroup.add(shellMesh);

    const ringConfigs = [
      { radius: 2.35, tube: 0.022, color: 0x22d3ee, rx: 1.1, ry: 0.3 },
      { radius: 3.15, tube: 0.018, color: 0xd946ef, rx: -0.55, ry: 0.85 },
      { radius: 3.95, tube: 0.015, color: 0xf59e0b, rx: 0.35, ry: -1.05 },
    ];
    const rings = ringConfigs.map((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 96);
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.38,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.set(cfg.rx, cfg.ry, 0);
      heroGroup.add(mesh);
      return mesh;
    });

    // Software Engineering Concept Sculptures Orbiting the Core
    const conceptOrbiters = [];
    const conceptHitMeshes = [];
    const conceptBuilders = {
      "git-flow": buildGitFlowMesh,
      "cicd-ring": buildCicdPipelineMesh,
      "db-cluster": buildDatabaseStackMesh,
      "container-grid": buildContainerMatrixMesh,
      "qa-shield": buildQaShieldMesh,
      "code-brackets": buildCodeBracketsMesh,
    };

    ENGINEERING_CONCEPTS.forEach((concept, idx) => {
      const builder = conceptBuilders[concept.id];
      const sculpture = builder();
      const hitGeo = new THREE.SphereGeometry(0.75, 10, 10);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.userData = { concept };
      sculpture.add(hitMesh);

      heroGroup.add(sculpture);
      conceptHitMeshes.push(hitMesh);

      conceptOrbiters.push({
        id: concept.id,
        mesh: sculpture,
        radius: idx % 2 === 0 ? 2.85 : 3.7,
        speed: 0.22 + (idx % 3) * 0.05,
        phase: (idx / ENGINEERING_CONCEPTS.length) * Math.PI * 2,
        tiltX: (idx % 2 === 0 ? 1 : -1) * (0.28 + idx * 0.08),
        tiltZ: (idx % 3 === 0 ? -1 : 1) * 0.22,
      });
    });

    // API Data Packet Streamers zipping along inner orbit
    const packetStreams = [];
    const packetColors = [0x22d3ee, 0xd946ef, 0x34d399, 0xfbbf24];
    for (let i = 0; i < 10; i++) {
      const pMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 8, 8),
        new THREE.MeshBasicMaterial({ color: packetColors[i % packetColors.length] })
      );
      heroGroup.add(pMesh);
      packetStreams.push({
        mesh: pMesh,
        radius: 2.35,
        speed: 0.95 + (i % 3) * 0.3,
        phase: (i / 10) * Math.PI * 2,
        tilt: 0.55 + (i % 2) * 0.45,
      });
    }

    // 2. Cybernetic Perspective Floor Grid + Tunnel Portals
    const floorGrid = new THREE.GridHelper(140, 70, 0x0ea5e9, 0x1e293b);
    floorGrid.position.set(0, -4.8, -28);
    if (Array.isArray(floorGrid.material)) {
      floorGrid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.18;
      });
    } else {
      floorGrid.material.transparent = true;
      floorGrid.material.opacity = 0.18;
    }
    scene.add(floorGrid);

    // Waypoint 3D Beacons & Depth Rings along Z
    const beaconMeshes = [];
    const beaconGroup = new THREE.Group();
    scene.add(beaconGroup);

    WAYPOINTS.forEach((wp, idx) => {
      if (idx > 0) {
        const portalGeo = new THREE.TorusGeometry(6.5, 0.03, 12, 80);
        const portalMat = new THREE.MeshBasicMaterial({
          color: wp.color,
          transparent: true,
          opacity: 0.14,
        });
        const portal = new THREE.Mesh(portalGeo, portalMat);
        portal.position.set(0, 0.5, wp.pos[2]);
        portal.rotation.z = idx * 0.4;
        scene.add(portal);
      }

      const bGroup = new THREE.Group();
      bGroup.position.set(wp.pos[0], wp.pos[1], wp.pos[2]);

      const gemGeo = new THREE.OctahedronGeometry(idx === 0 ? 0.01 : 0.65, 0);
      const gemMat = new THREE.MeshStandardMaterial({
        color: wp.color,
        emissive: wp.color,
        emissiveIntensity: 0.5,
        metalness: 0.7,
        roughness: 0.2,
        wireframe: idx % 2 === 1,
      });
      const gem = new THREE.Mesh(gemGeo, gemMat);
      gem.userData = { waypointId: wp.id, label: wp.label };
      bGroup.add(gem);
      beaconMeshes.push(gem);

      if (idx > 0) {
        const haloGeo = new THREE.TorusGeometry(1.05, 0.02, 12, 48);
        const haloMat = new THREE.MeshBasicMaterial({
          color: wp.color,
          transparent: true,
          opacity: 0.35,
        });
        const halo = new THREE.Mesh(haloGeo, haloMat);
        halo.rotation.x = Math.PI / 2.5;
        bGroup.add(halo);
      }

      beaconGroup.add(bGroup);
    });

    // 3. Floating Polyhedra Shards along Z-axis
    const shards = [];
    const shardGeos = [
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.TetrahedronGeometry(0.35, 0),
      new THREE.BoxGeometry(0.38, 0.38, 0.38),
    ];
    for (let i = 0; i < 28; i++) {
      const geo = shardGeos[i % shardGeos.length];
      const isWire = i % 2 === 0;
      const color = i % 3 === 0 ? 0x22d3ee : i % 3 === 1 ? 0xd946ef : 0x64748b;
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: isWire ? 0.35 : 0.15,
        wireframe: isWire,
        transparent: true,
        opacity: isWire ? 0.32 : 0.45,
        metalness: 0.6,
        roughness: 0.3,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const spreadX = (Math.sin(i * 17.3) * 0.5 + (i % 2 === 0 ? 0.55 : -0.55)) * 12;
      const spreadY = Math.cos(i * 11.7) * 5.2;
      const spreadZ = 4 - i * 2.3;
      mesh.position.set(spreadX, spreadY, spreadZ);
      scene.add(mesh);
      shards.push({
        mesh,
        baseY: spreadY,
        rotSpeedX: 0.15 + (i % 5) * 0.06,
        rotSpeedY: 0.2 + (i % 4) * 0.07,
        floatOffset: i * 0.7,
      });
    }

    // 4. 3D Particle Starfield / Nebula
    const particleCount = 1300;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cCyan = new THREE.Color(0x38bdf8);
    const cFuchsia = new THREE.Color(0xd946ef);
    const cSlate = new THREE.Color(0x94a3b8);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 44;
      positions[i3 + 1] = (Math.random() - 0.5) * 26;
      positions[i3 + 2] = 14 - Math.random() * 82;

      const pick = i % 5 === 0 ? cFuchsia : i % 2 === 0 ? cCyan : cSlate;
      colors[i3] = pick.r;
      colors[i3 + 1] = pick.g;
      colors[i3 + 2] = pick.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleTex = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.26,
      map: particleTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interaction state
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const pointerNdc = new THREE.Vector2(99, 99);
    const raycaster = new THREE.Raycaster();
    let scrollProgress = 0;
    let lastReportedDepth = -1;

    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };
    updateScroll();

    const handleMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouse.targetX = nx;
      mouse.targetY = ny;
      pointerNdc.set(nx, ny);
    };

    const handleClick = () => {
      if (!exploreRef.current) return;
      raycaster.setFromCamera(pointerNdc, camera);
      const beaconHits = raycaster.intersectObjects(beaconMeshes, false);
      if (beaconHits.length > 0 && beaconHits[0].object.userData.waypointId) {
        const id = beaconHits[0].object.userData.waypointId;
        if (onNavRef.current) onNavRef.current(id);
      }
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize);
    renderer.domElement.addEventListener("click", handleClick);

    const clock = new THREE.Clock();
    const targetCamPos = new THREE.Vector3();
    const targetLookAt = new THREE.Vector3();
    const currentLookAt = new THREE.Vector3(0.4, 0.2, -3);
    const focusWorldPos = new THREE.Vector3();
    let prevExplore = exploreRef.current;
    let prevFocused = focusedRef.current;
    let glideFrames = 0;
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const motionScale = prefersReducedMotion ? 0.15 : 1;

      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Animate Hero Gyroscope Core
      coreMesh.rotation.x = elapsed * 0.32 * motionScale;
      coreMesh.rotation.y = elapsed * 0.48 * motionScale;
      shellMesh.rotation.x = -elapsed * 0.18 * motionScale;
      shellMesh.rotation.y = elapsed * 0.25 * motionScale;
      heroGroup.position.y = 0.4 + Math.sin(elapsed * 0.9) * 0.16 * motionScale;

      rings.forEach((r, idx) => {
        r.rotation.z += (0.004 + idx * 0.0018) * motionScale;
        r.rotation.x += 0.0014 * (idx % 2 === 0 ? 1 : -1) * motionScale;
      });

      // Animate Software Engineering Concept Orbiters
      conceptOrbiters.forEach((orb) => {
        const isFocused = exploreRef.current && focusedRef.current === orb.id;
        const speedFactor = isFocused ? 0.25 : 1;
        const angle = elapsed * orb.speed * motionScale * speedFactor + orb.phase;

        const ox = Math.cos(angle) * orb.radius;
        const oz = Math.sin(angle) * orb.radius;
        const oy = Math.sin(angle * 1.2 + orb.tiltX) * 1.15;

        orb.mesh.position.set(ox, oy, oz);
        orb.mesh.rotation.y = elapsed * 0.45 * motionScale;
        orb.mesh.rotation.x = Math.sin(elapsed * 0.35 + orb.phase) * 0.25;

        const targetScale = isFocused ? 1.35 : 1.0;
        orb.mesh.scale.lerp(
          new THREE.Vector3(targetScale, targetScale, targetScale),
          0.08
        );

        // Animate internal Git pulse
        if (orb.mesh.userData.featureCurve && orb.mesh.userData.pulse) {
          const t = (elapsed * 0.45) % 1;
          orb.mesh.userData.featureCurve.getPointAt(t, orb.mesh.userData.pulse.position);
        }

        // Animate internal Container breathing
        if (orb.mesh.userData.cubes) {
          const expand = 1 + Math.sin(elapsed * 1.8) * 0.14;
          orb.mesh.userData.cubes.forEach((c) => {
            c.position.copy(c.userData.basePos).multiplyScalar(expand);
          });
        }
      });

      // Animate API Data Packet Streams
      packetStreams.forEach((pkt) => {
        const a = elapsed * pkt.speed * motionScale + pkt.phase;
        pkt.mesh.position.set(
          Math.cos(a) * pkt.radius,
          Math.sin(a) * Math.sin(pkt.tilt) * pkt.radius,
          Math.sin(a) * Math.cos(pkt.tilt) * pkt.radius
        );
      });

      // Animate Waypoint Beacons
      beaconMeshes.forEach((b, idx) => {
        b.rotation.y = elapsed * 0.55 * motionScale + idx;
        b.rotation.x = Math.sin(elapsed * 0.4 + idx) * 0.3;
      });

      // Animate Shards
      shards.forEach((s) => {
        s.mesh.rotation.x += s.rotSpeedX * 0.012 * motionScale;
        s.mesh.rotation.y += s.rotSpeedY * 0.012 * motionScale;
        s.mesh.position.y =
          s.baseY + Math.sin(elapsed * 0.7 + s.floatOffset) * 0.35 * motionScale;
      });

      particles.rotation.z = elapsed * 0.012 * motionScale;

      // Camera orchestration
      controls.enabled = exploreRef.current;

      if (exploreRef.current !== prevExplore) {
        prevExplore = exploreRef.current;
        if (exploreRef.current) {
          glideFrames = 45;
        }
      }
      if (focusedRef.current !== prevFocused) {
        prevFocused = focusedRef.current;
        glideFrames = 55;
      }

      if (!exploreRef.current) {
        const zTravel = 9 - scrollProgress * 58;
        const arcX = Math.sin(scrollProgress * Math.PI * 2.2) * 1.45 + mouse.x * 1.1;
        const arcY = 0.75 + Math.cos(scrollProgress * Math.PI * 1.5) * 0.45 + mouse.y * 0.75;

        targetCamPos.set(arcX, arcY, zTravel);
        camera.position.lerp(targetCamPos, 0.055);

        targetLookAt.set(mouse.x * 0.65, mouse.y * 0.45, zTravel - 11);
        currentLookAt.lerp(targetLookAt, 0.06);
        camera.lookAt(currentLookAt);

        cyanLight.position.z = zTravel - 4;
        fuchsiaLight.position.z = zTravel - 16;

        const roundedDepth = Math.round(Math.abs(zTravel - 9));
        if (roundedDepth !== lastReportedDepth && onDepthRef.current) {
          lastReportedDepth = roundedDepth;
          onDepthRef.current(roundedDepth);
        }
      } else {
        if (focusedRef.current) {
          const targetOrb = conceptOrbiters.find((o) => o.id === focusedRef.current);
          if (targetOrb) {
            targetOrb.mesh.getWorldPosition(focusWorldPos);
            controls.target.lerp(focusWorldPos, 0.1);
            if (glideFrames > 0) {
              targetCamPos.set(
                focusWorldPos.x + 1.8,
                focusWorldPos.y + 1.0,
                focusWorldPos.z + 3.1
              );
              camera.position.lerp(targetCamPos, 0.08);
              glideFrames--;
            }
          }
        } else if (glideFrames > 0) {
          controls.target.lerp(heroGroup.position, 0.1);
          targetCamPos.set(heroGroup.position.x + 0.5, heroGroup.position.y + 1.1, heroGroup.position.z + 7.2);
          camera.position.lerp(targetCamPos, 0.08);
          glideFrames--;
        }
        controls.update();

        raycaster.setFromCamera(pointerNdc, camera);
        const beaconHits = raycaster.intersectObjects(beaconMeshes, false);
        const conceptHits = raycaster.intersectObjects(conceptHitMeshes, false);

        const hitBeacon =
          beaconHits.length > 0 ? beaconHits[0].object.userData.label : null;
        const hitConcept =
          conceptHits.length > 0 ? conceptHits[0].object.userData.concept : null;

        setHoveredBeacon((prev) => (prev === hitBeacon ? prev : hitBeacon));
        setHoveredConcept((prev) =>
          prev?.id === hitConcept?.id ? prev : hitConcept
        );
        renderer.domElement.style.cursor =
          hitBeacon || hitConcept ? "pointer" : "grab";
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("click", handleClick);
      controls.dispose();

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      if (particleTex) particleTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglSupported) {
    return null;
  }

  return (
    <div
      ref={mountRef}
      aria-hidden={!exploreMode}
      className={`fixed inset-0 transition-opacity duration-700 ${
        exploreMode
          ? "z-30 pointer-events-auto opacity-100"
          : "z-0 pointer-events-none opacity-95"
      }`}
    >
      {exploreMode && hoveredBeacon && (
        <div className="fixed top-28 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full ultra-glass border border-cyan-400/40 text-xs font-black uppercase tracking-[0.25em] text-cyan-300 shadow-2xl pointer-events-none">
          Click to Jump: {hoveredBeacon}
        </div>
      )}

      {exploreMode && hoveredConcept && (
        <div className="fixed top-28 left-1/2 -translate-x-1/2 z-50 max-w-sm px-6 py-4 rounded-3xl ultra-glass border border-white/15 shadow-2xl pointer-events-none flex flex-col gap-1.5 text-center">
          <span
            className="text-[9px] font-black uppercase tracking-[0.25em]"
            style={{ color: hoveredConcept.accent }}
          >
            {hoveredConcept.tag}
          </span>
          <span className="text-sm font-black uppercase tracking-tight text-white">
            {hoveredConcept.title}
          </span>
          <span className="text-xs text-slate-300 font-medium leading-relaxed">
            {hoveredConcept.summary}
          </span>
        </div>
      )}
    </div>
  );
};

export default Scene3D;
