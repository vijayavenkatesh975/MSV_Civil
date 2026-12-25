import * as THREE from "three";

export type ProjectId =
  | "project-01"
  | "project-02"
  | "project-03"
  | "project-04"
  | "project-05"
  | "project-06"
  | "project-07"
  | "project-08"
  | "project-09";

type BuildingProfile = {
  width: number;
  depth: number;
  floors: number; // total storeys above plinth (e.g. 2 for G+1, 3 for G+2/stilt+2)
  stilt: boolean;
  lift: boolean;
  stairs: boolean;
  pergola: boolean;
  slopedRoof: boolean;
  bayWindow: "left" | "right" | "none";
  balconySide: "left" | "right" | "both" | "center";
  compoundWall: boolean;
  gateStyle: "arched-gold" | "slatted-wood" | "grille" | "slatted-steel";
  photoYaw: number;
  photoPitch: number;
  colors: {
    wall: string;
    trim: string;
    accent: string;
    roof: string;
    gate: string;
    cladding?: string;
  };
};

const PROFILES: Record<ProjectId, BuildingProfile> = {
  "project-01": {
    width: 5.6,
    depth: 4.5,
    floors: 2,
    stilt: false,
    lift: false,
    stairs: false,
    pergola: false,
    slopedRoof: true,
    bayWindow: "left",
    balconySide: "right",
    compoundWall: true,
    gateStyle: "arched-gold",
    photoYaw: 0.04,
    photoPitch: 0.08,
    colors: {
      wall: "#c7cfa3",
      trim: "#f5f3ea",
      accent: "#2b6cb0",
      roof: "#c85232",
      gate: "#1a1e24",
    },
  },
  "project-02": {
    width: 6.6,
    depth: 7.4,
    floors: 3,
    stilt: true,
    lift: true,
    stairs: false,
    pergola: true,
    slopedRoof: false,
    bayWindow: "right",
    balconySide: "right",
    compoundWall: true,
    gateStyle: "slatted-wood",
    photoYaw: -0.56,
    photoPitch: 0.11,
    colors: {
      wall: "#f4efe6",
      trim: "#3d3533",
      accent: "#dfd3be",
      roof: "#463f3d",
      gate: "#a67238",
      cladding: "#d9ccb4",
    },
  },
  "project-03": {
    width: 7.0,
    depth: 6.2,
    floors: 3,
    stilt: true,
    lift: false,
    stairs: false,
    pergola: false,
    slopedRoof: false,
    bayWindow: "none",
    balconySide: "center",
    compoundWall: true,
    gateStyle: "grille",
    photoYaw: 0.02,
    photoPitch: 0.07,
    colors: {
      wall: "#efe5bc",
      trim: "#c65a28",
      accent: "#523022",
      roof: "#f2efe8",
      gate: "#1f242c",
    },
  },
  "project-04": {
    width: 5.8,
    depth: 6.0,
    floors: 3,
    stilt: true,
    lift: false,
    stairs: false,
    pergola: true,
    slopedRoof: false,
    bayWindow: "left",
    balconySide: "right",
    compoundWall: true,
    gateStyle: "slatted-wood",
    photoYaw: -0.46,
    photoPitch: 0.1,
    colors: {
      wall: "#f2ebd9",
      trim: "#b55d35",
      accent: "#3e2b24",
      roof: "#e8e2d5",
      gate: "#9e512c",
      cladding: "#c8a882",
    },
  },
  "project-05": {
    width: 5.4,
    depth: 4.8,
    floors: 2,
    stilt: true,
    lift: false,
    stairs: true,
    pergola: true,
    slopedRoof: false,
    bayWindow: "right",
    balconySide: "left",
    compoundWall: true,
    gateStyle: "slatted-steel",
    photoYaw: -0.4,
    photoPitch: 0.09,
    colors: {
      wall: "#e5b8be",
      trim: "#f4f4f6",
      accent: "#4e342e",
      roof: "#b6bcc4",
      gate: "#7a828c",
    },
  },
  "project-06": {
    width: 7.2,
    depth: 6.2,
    floors: 2,
    stilt: false,
    lift: false,
    stairs: false,
    pergola: true,
    slopedRoof: true,
    bayWindow: "right",
    balconySide: "left",
    compoundWall: true,
    gateStyle: "arched-gold",
    photoYaw: -0.04,
    photoPitch: 0.08,
    colors: {
      wall: "#f5eccd",
      trim: "#f7f7f5",
      accent: "#1e222a",
      roof: "#d64d2f",
      gate: "#181a1f",
    },
  },
  "project-07": {
    width: 6.8,
    depth: 7.2,
    floors: 3,
    stilt: true,
    lift: false,
    stairs: false,
    pergola: true,
    slopedRoof: false,
    bayWindow: "none",
    balconySide: "both",
    compoundWall: false,
    gateStyle: "grille",
    photoYaw: -0.38,
    photoPitch: 0.09,
    colors: {
      wall: "#f5f7f8",
      trim: "#2a9ca8",
      accent: "#4f5e70",
      roof: "#dde3e8",
      gate: "#2d3540",
    },
  },
  "project-08": {
    width: 6.2,
    depth: 5.6,
    floors: 2,
    stilt: false,
    lift: false,
    stairs: true,
    pergola: true,
    slopedRoof: true,
    bayWindow: "right",
    balconySide: "left",
    compoundWall: true,
    gateStyle: "arched-gold",
    photoYaw: 0.03,
    photoPitch: 0.08,
    colors: {
      wall: "#f5f7fa",
      trim: "#e5e9ef",
      accent: "#262b30",
      roof: "#d8562b",
      gate: "#22262c",
    },
  },
  "project-09": {
    width: 5.6,
    depth: 6.6,
    floors: 3,
    stilt: true,
    lift: false,
    stairs: false,
    pergola: false,
    slopedRoof: true,
    bayWindow: "none",
    balconySide: "both",
    compoundWall: false,
    gateStyle: "grille",
    photoYaw: -0.32,
    photoPitch: 0.12,
    colors: {
      wall: "#56b2e8",
      trim: "#f6f8fa",
      accent: "#1c2e4a",
      roof: "#df592a",
      gate: "#22344d",
    },
  },
};

function makeBrickTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#c9b5a3";
  ctx.fillRect(0, 0, 256, 256);
  const rows = 16;
  const cols = 8;
  const rh = 256 / rows;
  const cw = 256 / cols;
  let seed = 413;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const h = 11 + rand() * 10;
      const l = 33 + rand() * 15;
      ctx.fillStyle = `hsl(${h} 52% ${l}%)`;
      ctx.fillRect(c * cw + offset + 1.5, r * rh + 1.5, cw - 3, rh - 3);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSoilTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#7b5839";
  ctx.fillRect(0, 0, 256, 256);
  let seed = 919;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 3200; i++) {
    ctx.fillStyle =
      rand() > 0.5 ? "rgba(255,235,205,0.14)" : "rgba(35,18,8,0.22)";
    ctx.fillRect(rand() * 256, rand() * 256, 1 + rand() * 2.4, 1 + rand() * 1.6);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makePlasterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#959aa0";
  ctx.fillRect(0, 0, 128, 128);
  let seed = 517;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle =
      rand() > 0.5 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
    ctx.fillRect(rand() * 128, rand() * 128, 2, 1.4);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

type CamKeyframe = {
  yaw: number;
  pitch: number;
  distFactor: number;
  targetYFactor: number;
};

function getCameraKeyframes(p: BuildingProfile): CamKeyframe[] {
  const baseYaw = p.photoYaw;
  const sign = baseYaw <= -0.15 ? -1 : 1;
  return [
    // 1. Land preparation — elevated aerial perspective
    { yaw: baseYaw + 0.55 * sign, pitch: 0.72, distFactor: 1.48, targetYFactor: 0.04 },
    // 2. Soil excavation — isometric perspective showing excavation depth
    { yaw: -0.78, pitch: 0.56, distFactor: 1.24, targetYFactor: 0.02 },
    // 3. Steel reinforcement — close three-quarter perspective
    { yaw: -0.62, pitch: 0.44, distFactor: 1.12, targetYFactor: 0.08 },
    // 4. Foundation & plinth — elevated corner perspective
    { yaw: 0.52, pitch: 0.48, distFactor: 1.18, targetYFactor: 0.1 },
    // 5. Vertical columns — low three-quarter perspective
    { yaw: -0.5, pitch: 0.24, distFactor: 1.25, targetYFactor: 0.22 },
    // 6. Beams & slabs — structural framework perspective
    { yaw: 0.44, pitch: 0.34, distFactor: 1.32, targetYFactor: 0.34 },
    // 7. Rising floors — gradually elevated camera movement
    { yaw: baseYaw - 0.34 * sign, pitch: 0.36, distFactor: 1.42, targetYFactor: 0.46 },
    // 8. Brickwork — front and side corner perspective
    { yaw: baseYaw - 0.28, pitch: 0.26, distFactor: 1.44, targetYFactor: 0.48 },
    // 9. Staircase and special features — conceptual cutaway perspective
    { yaw: baseYaw + 0.22, pitch: 0.28, distFactor: 1.3, targetYFactor: 0.44 },
    // 10. Roof and terrace — elevated rooftop perspective
    { yaw: baseYaw - 0.4, pitch: 0.62, distFactor: 1.45, targetYFactor: 0.64 },
    // 11. Utility preparation — conceptual close-up
    { yaw: baseYaw + 0.18, pitch: 0.24, distFactor: 1.22, targetYFactor: 0.48 },
    // 12. Cement plastering — exterior three-quarter perspective
    { yaw: baseYaw - 0.32, pitch: 0.24, distFactor: 1.42, targetYFactor: 0.48 },
    // 13. White primer — smooth exterior perspective
    { yaw: baseYaw + 0.22, pitch: 0.2, distFactor: 1.4, targetYFactor: 0.48 },
    // 14. Exterior painting — gradual architectural camera movement
    { yaw: baseYaw - 0.14, pitch: 0.15, distFactor: 1.36, targetYFactor: 0.47 },
    // 15. Final finishing — street-level perspective
    { yaw: baseYaw * 0.9, pitch: p.photoPitch + 0.03, distFactor: 1.32, targetYFactor: 0.46 },
    // 16. Completed building — camera angle matching original photo
    { yaw: p.photoYaw, pitch: p.photoPitch, distFactor: 1.28, targetYFactor: 0.46 },
  ];
}

export function createThreeDiorama(
  canvas: HTMLCanvasElement,
  slug: string,
) {
  const key = (slug in PROFILES ? slug : "project-04") as ProjectId;
  const profile = PROFILES[key];

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, innerWidth < 760 ? 1.25 : 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#101722");
  scene.fog = new THREE.Fog("#101722", 22, 42);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);

  // Lighting: natural sky hemisphere + directional warm sunlight with soft shadows
  const hemi = new THREE.HemisphereLight("#dbeafe", "#2b2118", 0.95);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight("#fff7ed", 2.0);
  sun.position.set(11, 16, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 40;
  sun.shadow.camera.left = -10;
  sun.shadow.camera.right = 10;
  sun.shadow.camera.top = 12;
  sun.shadow.camera.bottom = -6;
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  const rim = new THREE.DirectionalLight("#93c5fd", 0.55);
  rim.position.set(-9, 8, -8);
  scene.add(rim);

  // Architectural site grid floor
  const grid = new THREE.GridHelper(28, 28, "#334761", "#1d293a");
  grid.position.y = -0.58;
  scene.add(grid);

  const brickTex = makeBrickTexture();
  const soilTex = makeSoilTexture();
  const plasterTex = makePlasterTexture();

  // Track disposables cleanly
  const disposables: { dispose: () => void }[] = [brickTex, soilTex, plasterTex];
  const regGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    disposables.push(g);
    return g;
  };
  const regMat = <T extends THREE.Material>(m: T): T => {
    disposables.push(m);
    return m;
  };

  const W = profile.width;
  const D = profile.depth;
  const FH = 2.15; // floor-to-floor height in scene units
  const totalH = profile.floors * FH;

  // Materials
  const soilMat = regMat(
    new THREE.MeshStandardMaterial({ map: soilTex, roughness: 0.95, metalness: 0.02 }),
  );
  const darkEarthMat = regMat(
    new THREE.MeshStandardMaterial({ color: "#2d1b0f", roughness: 0.98 }),
  );
  const concreteMat = regMat(
    new THREE.MeshStandardMaterial({ color: "#aeb5bc", roughness: 0.85, metalness: 0.05 }),
  );
  const rebarMat = regMat(
    new THREE.MeshStandardMaterial({ color: "#525b66", roughness: 0.45, metalness: 0.72 }),
  );
  const stirrupMat = regMat(
    new THREE.MeshStandardMaterial({ color: "#c29b70", roughness: 0.55, metalness: 0.45 }),
  );
  const brickMat = regMat(
    new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.88, transparent: true, opacity: 1 }),
  );
  const plasterMat = regMat(
    new THREE.MeshStandardMaterial({ map: plasterTex, color: "#8e949b", roughness: 0.92 }),
  );
  const primerMat = regMat(
    new THREE.MeshStandardMaterial({ color: "#f3f5f7", roughness: 0.78 }),
  );
  const paintWallMat = regMat(
    new THREE.MeshStandardMaterial({ color: profile.colors.wall, roughness: 0.7 }),
  );
  const paintTrimMat = regMat(
    new THREE.MeshStandardMaterial({ color: profile.colors.trim, roughness: 0.6 }),
  );
  const paintAccentMat = regMat(
    new THREE.MeshStandardMaterial({ color: profile.colors.accent, roughness: 0.62 }),
  );
  const roofFinishMat = regMat(
    new THREE.MeshStandardMaterial({ color: profile.colors.roof, roughness: 0.65 }),
  );
  const glassMat = regMat(
    new THREE.MeshStandardMaterial({
      color: "#1e3a5f",
      roughness: 0.14,
      metalness: 0.75,
      emissive: "#0c1b2e",
    }),
  );
  const gateMat = regMat(
    new THREE.MeshStandardMaterial({ color: profile.colors.gate, roughness: 0.45, metalness: 0.55 }),
  );
  const goldMat = regMat(
    new THREE.MeshStandardMaterial({ color: "#d4af37", roughness: 0.3, metalness: 0.85 }),
  );
  const pipeBlueMat = regMat(
    new THREE.MeshStandardMaterial({ color: "#38bdf8", roughness: 0.35, emissive: "#0369a1", emissiveIntensity: 0.3 }),
  );
  const conduitAmberMat = regMat(
    new THREE.MeshStandardMaterial({ color: "#fbbf24", roughness: 0.35, emissive: "#b45309", emissiveIntensity: 0.25 }),
  );
  const featureCyanMat = regMat(
    new THREE.MeshStandardMaterial({
      color: "#7dd3fc",
      transparent: true,
      opacity: 0.52,
      roughness: 0.2,
      emissive: "#0284c7",
      emissiveIntensity: 0.35,
    }),
  );

  // Stage Groups
  const siteGroup = new THREE.Group();
  const pegsGroup = new THREE.Group();
  const excavationGroup = new THREE.Group();
  const rebarGroup = new THREE.Group();
  const plinthGroup = new THREE.Group();
  const floorFrames: { cols: THREE.Group; beams: THREE.Group; rebars: THREE.Group }[] = [];
  const wallMeshes: THREE.Mesh[] = [];
  const wallGroup = new THREE.Group();
  const trimGroup = new THREE.Group();
  const accentGroup = new THREE.Group();
  const specialGroup = new THREE.Group();
  const roofGroup = new THREE.Group();
  const mepGroup = new THREE.Group();
  const finishGroup = new THREE.Group();

  scene.add(
    siteGroup,
    pegsGroup,
    excavationGroup,
    rebarGroup,
    plinthGroup,
    wallGroup,
    trimGroup,
    accentGroup,
    specialGroup,
    roofGroup,
    mepGroup,
    finishGroup,
  );

  // 1. Cutaway Soil Base
  const baseGeo = regGeo(new THREE.BoxGeometry(W + 1.8, 0.65, D + 1.8));
  const baseMesh = new THREE.Mesh(baseGeo, soilMat);
  baseMesh.position.y = -0.325;
  baseMesh.receiveShadow = true;
  baseMesh.castShadow = true;
  siteGroup.add(baseMesh);

  // Survey pegs + layout chalk lines (Stage 1)
  const pegGeo = regGeo(new THREE.CylinderGeometry(0.04, 0.04, 0.45, 8));
  const pegTipGeo = regGeo(new THREE.CylinderGeometry(0.045, 0.045, 0.1, 8));
  const redMat = regMat(new THREE.MeshStandardMaterial({ color: "#ff4757" }));
  const whiteMat = regMat(new THREE.MeshStandardMaterial({ color: "#f8fafc" }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const peg = new THREE.Mesh(pegGeo, whiteMat);
      peg.position.set((W / 2 + 0.25) * sx, 0.2, (D / 2 + 0.25) * sz);
      const tip = new THREE.Mesh(pegTipGeo, redMat);
      tip.position.set((W / 2 + 0.25) * sx, 0.4, (D / 2 + 0.25) * sz);
      pegsGroup.add(peg, tip);
    }
  }
  const chalkPts = [
    new THREE.Vector3(-W / 2 - 0.2, 0.03, -D / 2 - 0.2),
    new THREE.Vector3(W / 2 + 0.2, 0.03, -D / 2 - 0.2),
    new THREE.Vector3(W / 2 + 0.2, 0.03, D / 2 + 0.2),
    new THREE.Vector3(-W / 2 - 0.2, 0.03, D / 2 + 0.2),
  ];
  const chalkGeo = regGeo(new THREE.BufferGeometry().setFromPoints(chalkPts));
  const chalkMat = regMat(new THREE.LineBasicMaterial({ color: "#e2e8f0" }));
  pegsGroup.add(new THREE.LineLoop(chalkGeo, chalkMat));

  // Column grid positions (3x3 or 4x3 depending on width)
  const colXs = W >= 6.4 ? [-W * 0.45, -W * 0.15, W * 0.15, W * 0.45] : [-W * 0.44, 0, W * 0.44];
  const colZs = D >= 6.4 ? [-D * 0.44, -D * 0.14, D * 0.14, D * 0.44] : [-D * 0.42, 0, D * 0.42];

  // 2 & 3. Excavation Pits & Rebar Cages
  const pitGeo = regGeo(new THREE.BoxGeometry(0.76, 0.36, 0.76));
  const pccGeo = regGeo(new THREE.BoxGeometry(0.68, 0.08, 0.68));
  const barGeo = regGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.9, 6));
  const meshBarGeo = regGeo(new THREE.BoxGeometry(0.58, 0.025, 0.025));
  const stirrupGeo = regGeo(new THREE.BoxGeometry(0.24, 0.022, 0.24));

  for (const cx of colXs) {
    for (const cz of colZs) {
      const pit = new THREE.Mesh(pitGeo, darkEarthMat);
      pit.position.set(cx, -0.14, cz);
      excavationGroup.add(pit);

      // PCC pad + Rebar mat + starter cage
      const pad = new THREE.Mesh(pccGeo, concreteMat);
      pad.position.set(cx, -0.24, cz);
      rebarGroup.add(pad);

      for (let m = -2; m <= 2; m++) {
        const rx = new THREE.Mesh(meshBarGeo, rebarMat);
        rx.position.set(cx, -0.18, cz + m * 0.11);
        const rz = new THREE.Mesh(meshBarGeo, rebarMat);
        rz.rotation.y = Math.PI / 2;
        rz.position.set(cx + m * 0.11, -0.17, cz);
        rebarGroup.add(rx, rz);
      }
      for (const bx of [-0.08, 0.08]) {
        for (const bz of [-0.08, 0.08]) {
          const vb = new THREE.Mesh(barGeo, rebarMat);
          vb.position.set(cx + bx, 0.25, cz + bz);
          rebarGroup.add(vb);
        }
      }
      for (let s = 0; s < 4; s++) {
        const st = new THREE.Mesh(stirrupGeo, stirrupMat);
        st.position.set(cx, -0.02 + s * 0.18, cz);
        rebarGroup.add(st);
      }
    }
  }
  // Excavation trench rims
  const trenchMat = darkEarthMat;
  for (const sx of [-1, 1]) {
    const tr = new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.32, 0.24, D * 0.92)), trenchMat);
    tr.position.set(colXs[sx < 0 ? 0 : colXs.length - 1], -0.1, 0);
    excavationGroup.add(tr);
  }
  for (const sz of [-1, 1]) {
    const tr = new THREE.Mesh(regGeo(new THREE.BoxGeometry(W * 0.92, 0.24, 0.32)), trenchMat);
    tr.position.set(0, -0.1, colZs[sz < 0 ? 0 : colZs.length - 1]);
    excavationGroup.add(tr);
  }

  // 4. Foundation Concrete & Plinth
  const plinthGeo = regGeo(new THREE.BoxGeometry(W + 0.35, 0.36, D + 0.35));
  const plinthMesh = new THREE.Mesh(plinthGeo, concreteMat);
  plinthMesh.position.y = 0.18;
  plinthMesh.castShadow = true;
  plinthMesh.receiveShadow = true;
  plinthGroup.add(plinthMesh);

  // 5–7. Floor-by-Floor Columns, Beams, Slabs & Vertical Rebar
  const colGeo = regGeo(new THREE.BoxGeometry(0.26, FH, 0.26));
  const colRebarGeo = regGeo(new THREE.CylinderGeometry(0.015, 0.015, 0.65, 6));
  const slabGeo = regGeo(new THREE.BoxGeometry(W + 0.2, 0.18, D + 0.2));
  const beamXGeo = regGeo(new THREE.BoxGeometry(W + 0.1, 0.26, 0.22));
  const beamZGeo = regGeo(new THREE.BoxGeometry(0.22, 0.26, D + 0.1));

  for (let f = 0; f < profile.floors; f++) {
    const yBase = 0.36 + f * FH;
    const cols = new THREE.Group();
    cols.position.y = yBase;
    const beams = new THREE.Group();
    const rebars = new THREE.Group();

    for (const cx of colXs) {
      for (const cz of colZs) {
        const col = new THREE.Mesh(colGeo, concreteMat);
        col.position.set(cx, FH / 2, cz);
        col.castShadow = true;
        col.receiveShadow = true;
        cols.add(col);

        for (const rx of [-0.07, 0.07]) {
          for (const rz of [-0.07, 0.07]) {
            const rb = new THREE.Mesh(colRebarGeo, stirrupMat);
            rb.position.set(cx + rx, yBase + FH + 0.28, cz + rz);
            rebars.add(rb);
          }
        }
      }
    }

    const slab = new THREE.Mesh(slabGeo, concreteMat);
    slab.position.y = yBase + FH;
    slab.castShadow = true;
    slab.receiveShadow = true;
    beams.add(slab);

    for (const cz of [colZs[0], colZs[colZs.length - 1]]) {
      const bx = new THREE.Mesh(beamXGeo, concreteMat);
      bx.position.set(0, yBase + FH - 0.12, cz);
      beams.add(bx);
    }
    for (const cx of [colXs[0], colXs[colXs.length - 1]]) {
      const bz = new THREE.Mesh(beamZGeo, concreteMat);
      bz.position.set(cx, yBase + FH - 0.12, 0);
      beams.add(bz);
    }

    scene.add(cols, beams, rebars);
    floorFrames.push({ cols, beams, rebars });
  }

  // Helper to add a wall block whose material transitions smoothly from brick -> plaster -> primer -> painted
  function addWallBlock(
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    targetMat: THREE.Material = paintWallMat,
    group: THREE.Group = wallGroup,
  ) {
    const m = new THREE.Mesh(regGeo(new THREE.BoxGeometry(w, h, d)), brickMat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    m.userData.finalMat = targetMat;
    group.add(m);
    wallMeshes.push(m);
    return m;
  }

  // 8. Brickwork & Project-Specific Architectural Volumes
  const startFloor = profile.stilt ? 1 : 0;
  for (let f = startFloor; f < profile.floors; f++) {
    const yCenter = 0.36 + f * FH + FH / 2;
    // Main core volume slightly inset so columns/beams show structural depth
    addWallBlock(W - 0.16, FH - 0.16, D - 0.16, 0, yCenter, 0, paintWallMat);

    // Project-specific façade bays, window frames, balconies & decorative cladding
    if (profile.bayWindow === "left") {
      addWallBlock(W * 0.34, FH * 0.72, 0.45, -W * 0.24, yCenter + 0.05, D / 2 + 0.14, paintTrimMat, trimGroup);
    } else if (profile.bayWindow === "right") {
      addWallBlock(W * 0.32, FH * 0.72, 0.42, W * 0.24, yCenter + 0.05, D / 2 + 0.12, paintTrimMat, trimGroup);
    }

    if (profile.balconySide === "right" || profile.balconySide === "both") {
      const bal = new THREE.Mesh(regGeo(new THREE.BoxGeometry(W * 0.36, 0.14, 0.55)), paintTrimMat);
      bal.position.set(W * 0.25, 0.36 + f * FH + 0.08, D / 2 + 0.24);
      trimGroup.add(bal);
      const rail = new THREE.Mesh(regGeo(new THREE.BoxGeometry(W * 0.36, 0.42, 0.06)), gateMat);
      rail.position.set(W * 0.25, 0.36 + f * FH + 0.36, D / 2 + 0.48);
      finishGroup.add(rail);
    }
    if (profile.balconySide === "left" || profile.balconySide === "both") {
      const bal = new THREE.Mesh(regGeo(new THREE.BoxGeometry(W * 0.36, 0.14, 0.55)), paintTrimMat);
      bal.position.set(-W * 0.25, 0.36 + f * FH + 0.08, D / 2 + 0.24);
      trimGroup.add(bal);
      const rail = new THREE.Mesh(regGeo(new THREE.BoxGeometry(W * 0.36, 0.42, 0.06)), gateMat);
      rail.position.set(-W * 0.25, 0.36 + f * FH + 0.36, D / 2 + 0.48);
      finishGroup.add(rail);
    }

    // Glazed window bays on front & sides (Stage 15 finishing)
    const winW = W * 0.24;
    const winH = FH * 0.46;
    for (const wx of [-W * 0.25, W * 0.25]) {
      const win = new THREE.Mesh(regGeo(new THREE.BoxGeometry(winW, winH, 0.08)), glassMat);
      win.position.set(wx, yCenter + 0.06, D / 2 - 0.02);
      finishGroup.add(win);
      // Window hood chajja
      const hood = new THREE.Mesh(regGeo(new THREE.BoxGeometry(winW + 0.22, 0.09, 0.34)), paintTrimMat);
      hood.position.set(wx, yCenter + winH / 2 + 0.12, D / 2 + 0.14);
      trimGroup.add(hood);
    }
    // Side windows
    for (const wz of [-D * 0.22, D * 0.22]) {
      const sw = new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.08, winH * 0.85, D * 0.18)), glassMat);
      sw.position.set(-W / 2 + 0.02, yCenter + 0.04, wz);
      finishGroup.add(sw);
    }
  }

  // Distinct project architectural signatures
  if (key === "project-01") {
    // Tall central blue glass stairwell window + pediment gable
    const strip = new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.95, totalH * 0.86, 0.12)), glassMat);
    strip.position.set(0, 0.36 + totalH * 0.45, D / 2 - 0.01);
    finishGroup.add(strip);
  } else if (key === "project-02" || key === "project-04") {
    // Corner cladding/signboard tower above stilt parking
    const towerY0 = 0.36 + startFloor * FH;
    const towerH = (profile.floors - startFloor) * FH;
    const tower = addWallBlock(1.45, towerH + 0.25, 1.45, -W * 0.34, towerY0 + towerH / 2, D * 0.36, paintAccentMat, accentGroup);
    tower.castShadow = true;
  } else if (key === "project-03") {
    // Central dark brown band + burnt orange flanking pilasters
    addWallBlock(1.5, totalH, 0.24, 0, 0.36 + totalH / 2, D / 2 + 0.02, paintAccentMat, accentGroup);
    addWallBlock(0.95, totalH, 0.2, -W * 0.31, 0.36 + totalH / 2, D / 2 + 0.02, paintTrimMat, trimGroup);
    addWallBlock(0.95, totalH, 0.2, W * 0.31, 0.36 + totalH / 2, D / 2 + 0.02, paintTrimMat, trimGroup);
  } else if (key === "project-07") {
    // Central turquoise accent band + slate blue stripes
    addWallBlock(1.5, totalH * 0.68, 0.22, 0, 0.36 + FH * 2, D / 2 + 0.03, paintTrimMat, trimGroup);
    addWallBlock(1.2, totalH * 0.68, 0.2, -W * 0.36, 0.36 + FH * 2, D / 2 + 0.02, paintAccentMat, accentGroup);
    addWallBlock(1.2, totalH * 0.68, 0.2, W * 0.36, 0.36 + FH * 2, D / 2 + 0.02, paintAccentMat, accentGroup);
  } else if (key === "project-09") {
    // Paired classical white pilasters
    for (const px of [-W * 0.35, -W * 0.1, W * 0.1, W * 0.35]) {
      const pil = new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.24, totalH * 0.72, 0.26)), paintTrimMat);
      pil.position.set(px, 0.36 + FH * 2, D / 2 + 0.06);
      trimGroup.add(pil);
    }
  }

  // 9. Special Architectural Feature (Lift / Internal Stairs / Balcony Core)
  if (profile.lift) {
    const shaft = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(1.1, totalH + 0.7, 1.1)),
      featureCyanMat,
    );
    shaft.position.set(-W * 0.14, 0.36 + (totalH + 0.7) / 2, 0);
    const car = new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.75, 0.9, 0.75)), goldMat);
    car.position.set(-W * 0.14, 0.36 + FH * 1.4, 0);
    specialGroup.add(shaft, car);
  } else if (profile.stairs) {
    for (let s = 0; s < 10; s++) {
      const step = new THREE.Mesh(
        regGeo(new THREE.BoxGeometry(0.9, 0.16, 0.32)),
        featureCyanMat,
      );
      step.position.set(0, 0.52 + s * (FH / 9), -D * 0.15 + s * 0.22);
      specialGroup.add(step);
    }
  } else {
    const core = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(W * 0.36, FH * 0.85, 0.6)),
      featureCyanMat,
    );
    core.position.set(0, 0.36 + FH * 1.4, D * 0.32);
    specialGroup.add(core);
  }

  // 10. Roof, Terrace Parapet, Pergola & Tiled Canopies
  const roofY = 0.36 + totalH + 0.1;
  roofGroup.position.y = roofY;
  // Parapet walls
  const pH = 0.78;
  const pFB = regGeo(new THREE.BoxGeometry(W + 0.2, pH, 0.18));
  const pLR = regGeo(new THREE.BoxGeometry(0.18, pH, D + 0.2));
  for (const sz of [-1, 1]) {
    const pw = new THREE.Mesh(pFB, roofFinishMat);
    pw.position.set(0, pH / 2, (D / 2) * sz);
    pw.castShadow = true;
    roofGroup.add(pw);
  }
  for (const sx of [-1, 1]) {
    const pw = new THREE.Mesh(pLR, roofFinishMat);
    pw.position.set((W / 2) * sx, pH / 2, 0);
    pw.castShadow = true;
    roofGroup.add(pw);
  }
  // Staircase headroom tower
  const headRoom = new THREE.Mesh(regGeo(new THREE.BoxGeometry(1.7, 1.45, 2.0)), paintWallMat);
  headRoom.position.set(-W * 0.2, 0.72, -D * 0.2);
  headRoom.castShadow = true;
  roofGroup.add(headRoom);

  if (profile.pergola) {
    for (let r = 0; r < 6; r++) {
      const rafter = new THREE.Mesh(regGeo(new THREE.BoxGeometry(W * 0.42, 0.12, 0.12)), paintTrimMat);
      rafter.position.set(W * 0.16, 0.9, -D * 0.15 + r * 0.36);
      roofGroup.add(rafter);
    }
  }
  if (profile.slopedRoof) {
    // Terracotta sloped architectural canopy / pediment roof
    const slope = new THREE.Mesh(regGeo(new THREE.BoxGeometry(W * 0.56, 0.14, 0.9)), roofFinishMat);
    slope.rotation.x = 0.48;
    slope.position.set(W * 0.18, 0.22, D / 2 + 0.22);
    roofGroup.add(slope);
    const midSlope = new THREE.Mesh(regGeo(new THREE.BoxGeometry(W * 0.88, 0.12, 0.72)), roofFinishMat);
    midSlope.rotation.x = 0.45;
    midSlope.position.set(0, -totalH + FH + 0.05, D / 2 + 0.18);
    roofGroup.add(midSlope);
  }

  // 11. MEP Utilities (Water Risers, Overhead Tank Feed & Electrical Conduits)
  const riserGeo = regGeo(new THREE.CylinderGeometry(0.055, 0.055, totalH + 0.7, 8));
  for (const rx of [-W * 0.44, W * 0.44]) {
    const pipe = new THREE.Mesh(riserGeo, pipeBlueMat);
    pipe.position.set(rx, 0.36 + (totalH + 0.7) / 2, D * 0.48);
    mepGroup.add(pipe);
  }
  const tank = new THREE.Mesh(regGeo(new THREE.CylinderGeometry(0.45, 0.45, 0.85, 12)), pipeBlueMat);
  tank.position.set(-W * 0.2, roofY + 1.85, -D * 0.2);
  mepGroup.add(tank);
  for (let f = 0; f < profile.floors; f++) {
    const wire = new THREE.Mesh(regGeo(new THREE.BoxGeometry(W * 0.82, 0.055, 0.055)), conduitAmberMat);
    wire.position.set(0, 0.36 + f * FH + FH * 0.65, D / 2 + 0.04);
    mepGroup.add(wire);
  }

  // 15. Compound Wall & Main Gate
  if (profile.compoundWall) {
    const cwL = new THREE.Mesh(regGeo(new THREE.BoxGeometry(W * 0.48, 0.95, 0.18)), paintTrimMat);
    cwL.position.set(-W * 0.28, 0.65, D / 2 + 0.72);
    finishGroup.add(cwL);
  }
  const gate = new THREE.Mesh(regGeo(new THREE.BoxGeometry(W * 0.42, 0.92, 0.12)), gateMat);
  gate.position.set(W * 0.24, 0.64, D / 2 + 0.72);
  finishGroup.add(gate);
  if (profile.gateStyle === "arched-gold") {
    const arch = new THREE.Mesh(regGeo(new THREE.CylinderGeometry(W * 0.2, W * 0.2, 0.1, 16, 1, false, 0, Math.PI)), gateMat);
    arch.rotation.z = Math.PI / 2;
    arch.rotation.y = Math.PI / 2;
    arch.position.set(W * 0.24, 1.08, D / 2 + 0.72);
    finishGroup.add(arch);
    const med = new THREE.Mesh(regGeo(new THREE.BoxGeometry(0.32, 0.32, 0.15)), goldMat);
    med.position.set(W * 0.24, 0.75, D / 2 + 0.74);
    finishGroup.add(med);
  }

  const keyframes = getCameraKeyframes(profile);
  let width = 1;
  let height = 1;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width || canvas.clientWidth || 640));
    const h = Math.max(1, Math.round(rect.height || canvas.clientHeight || 480));
    if (w !== width || h !== height) {
      width = w;
      height = h;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
  }

  function lerp(a: number, b: number, t: number) {
    return a + (b - a) * t;
  }

  function setGroupScaleY(g: THREE.Object3D, factor: number) {
    const s = Math.max(0.001, Math.min(1, factor));
    g.visible = s > 0.01;
    g.scale.set(1, s, 1);
  }

  function render(progress: number) {
    resize();
    const clamped = Math.max(0, Math.min(1, progress));
    const stagePos = clamped * 15; // 0..15 across 16 stages
    const idx = Math.min(14, Math.floor(stagePos));
    const f = stagePos - idx;
    const smoothF = f * f * (3 - 2 * f);

    // Camera interpolation across all 16 perspectives
    const k0 = keyframes[idx];
    const k1 = keyframes[idx + 1];
    const yaw = lerp(k0.yaw, k1.yaw, smoothF);
    const pitch = lerp(k0.pitch, k1.pitch, smoothF);
    const groundSpan = Math.max(W, D) * 1.22;
    const fullSpan = Math.max(W * 1.25, D * 1.25, (totalH + 2.8) * 1.48);
    const growthBlend = Math.max(0, Math.min(1, (stagePos - 2.5) / 5.0));
    const baseExtent = lerp(groundSpan, fullSpan, growthBlend);
    const portraitBoost = camera.aspect < 1 ? 1.38 : 1.0;
    const dist =
      baseExtent * lerp(k0.distFactor, k1.distFactor, smoothF) * portraitBoost;
    const targetY =
      (totalH + 0.8) * lerp(k0.targetYFactor, k1.targetYFactor, smoothF);

    const cosP = Math.cos(pitch);
    camera.position.set(
      Math.sin(yaw) * cosP * dist,
      targetY + Math.sin(pitch) * dist,
      Math.cos(yaw) * cosP * dist,
    );
    camera.lookAt(0, targetY, 0);

    // Stage visibility & progressive construction states
    // 0: Land prep, 1: Excavation, 2: Rebar, 3: Plinth, 4: Columns, 5: Beams/Slabs,
    // 6: Rising floors, 7: Brickwork, 8: Special features, 9: Roof, 10: Utilities,
    // 11: Plaster, 12: Primer, 13: Exterior paint, 14: Finishing, 15: Completed photo
    siteGroup.visible = stagePos < 15;
    pegsGroup.visible = stagePos < 1.3;
    excavationGroup.visible = stagePos >= 0.6 && stagePos < 3.4;
    rebarGroup.visible = stagePos >= 1.7 && stagePos < 4.3;
    if (stagePos >= 1.7 && stagePos < 4.3) {
      setGroupScaleY(rebarGroup, (stagePos - 1.7) / 0.8);
    }

    plinthGroup.visible = stagePos >= 2.7;
    if (stagePos >= 2.7 && stagePos < 3.7) {
      setGroupScaleY(plinthGroup, (stagePos - 2.7) / 0.8);
    } else {
      plinthGroup.scale.set(1, 1, 1);
    }

    // Structural frame growth across stages 4..6
    floorFrames.forEach((frame, fi) => {
      const colStart = 3.8 + fi * 0.9;
      const beamStart = 4.6 + fi * 0.8;
      if (fi === 0) {
        setGroupScaleY(frame.cols, (stagePos - 3.6) / 0.8);
        setGroupScaleY(frame.beams, (stagePos - 4.5) / 0.7);
      } else {
        setGroupScaleY(frame.cols, (stagePos - colStart) / 0.75);
        setGroupScaleY(frame.beams, (stagePos - beamStart) / 0.7);
      }
      frame.rebars.visible =
        stagePos >= colStart + 0.3 && stagePos < 7.4;
    });

    // Brickwork (stage 7+) & Material transitions (stages 11, 12, 13+)
    const wallReveal = (stagePos - 6.6) / 1.0;
    wallGroup.visible = stagePos >= 6.6;
    if (wallGroup.visible) {
      setGroupScaleY(wallGroup, wallReveal);
    }
    trimGroup.visible = stagePos >= 8.2;
    accentGroup.visible = stagePos >= 8.2;

    // Translucent walls during stage 9 (index 8) & stage 11 (index 10) to showcase stairs/lift/MEP
    const xray =
      (stagePos > 7.6 && stagePos < 9.1) ||
      (stagePos > 9.6 && stagePos < 10.9);
    const activeWallMat =
      stagePos >= 12.6
        ? paintWallMat
        : stagePos >= 11.6
          ? primerMat
          : stagePos >= 10.6
            ? plasterMat
            : brickMat;

    brickMat.opacity = xray ? 0.32 : 1;
    for (const m of wallMeshes) {
      if (stagePos >= 12.6) {
        m.material = m.userData.finalMat || paintWallMat;
      } else {
        m.material = activeWallMat;
      }
    }

    specialGroup.visible = stagePos >= 7.7 && stagePos < 9.4;
    roofGroup.visible = stagePos >= 8.8;
    if (roofGroup.visible) {
      setGroupScaleY(roofGroup, (stagePos - 8.8) / 0.7);
    }
    mepGroup.visible = stagePos >= 9.7 && stagePos < 11.3;
    finishGroup.visible = stagePos >= 13.4;

    renderer.render(scene, camera);
  }

  function dispose() {
    renderer.dispose();
    for (const item of disposables) {
      item.dispose();
    }
  }

  return { render, dispose };
}
