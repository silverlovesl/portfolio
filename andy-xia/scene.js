/* ============================================================
   scene.js — WebGL backdrop: a star route through the timeline
   ------------------------------------------------------------
   Design intent:
   · The camera flies down a corridor of light; scroll = distance
     travelled. Each résumé chapter is a node on the route.
   · Degrades gracefully: if WebGL is missing, we add .no-webgl
     and the CSS gradient backdrop takes over.
   ============================================================ */

/* three.js is provided as a UMD global (THREE) by the page. */
const THREE = window.THREE;

if (!THREE) {
  document.body.classList.add("no-webgl");
  const el = document.getElementById("bg-canvas");
  if (el) el.style.display = "none";
  console.warn("[portfolio] three.js failed to load — CSS backdrop in use.");
}

const ROUTE_NODES = window.PORTFOLIO_NODES.slice();
/* Number of narrative chapters (waypoints are appended to ROUTE_NODES
   later, so this MUST be captured before that happens). */
const CH = ROUTE_NODES.length;
const ROUTE_CAM = window.PORTFOLIO_CAMPATH;
const TERMINUS_Z = -146;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMobile = window.matchMedia("(max-width: 900px)").matches;
const isCoarse = window.matchMedia("(pointer: coarse)").matches;

const canvas = document.getElementById("bg-canvas");

let renderer, scene, camera;
let starsFar, starsNear, gates = [], nodeGroups = [], terminus = null;
let route, comet, cometTail;
let routeCurve, lightCurve;
let raf = 0;
let running = true;

const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
const clock = new THREE.Clock();

const tmpV = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();

function boot3D() {

/* ------------------------------------------------------------ helpers */

function glowTexture() {
  const s = 128;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grad.addColorStop(0.0, "rgba(255,255,255,0.95)");
  grad.addColorStop(0.18, "rgba(255,255,255,0.55)");
  grad.addColorStop(0.45, "rgba(255,255,255,0.16)");
  grad.addColorStop(1.0, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const GLOW = glowTexture();

function makeStars(count, spreadZ) {
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const size = new Float32Array(count);

  const tint = [
    new THREE.Color(0xffffff),
    new THREE.Color(0xbfd8f2),
    new THREE.Color(0x8fb4e0),
    new THREE.Color(0xd8c9ff),
    new THREE.Color(0xfff0c6),
  ];

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    pos[i3] = (Math.random() - 0.5) * 86;
    pos[i3 + 1] = (Math.random() - 0.5) * 54;
    pos[i3 + 2] = 14 - Math.random() * spreadZ;

    const t = tint[Math.floor(Math.random() * tint.length)];
    col[i3] = t.r;
    col[i3 + 1] = t.g;
    col[i3 + 2] = t.b;

    size[i] = 0.06 + Math.random() * Math.random() * 0.5;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));

  const mat = new THREE.ShaderMaterial({
    uniforms: { uTex: { value: GLOW }, uOpacity: { value: 0.9 } },
    vertexShader: `
      attribute float aSize;
      varying float vFade;
      varying vec3 vCol;
      void main() {
        vCol = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * (320.0 / max(0.001, -mv.z));
        vFade = smoothstep(2.0, 16.0, -mv.z) * smoothstep(140.0, 60.0, -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform sampler2D uTex;
      uniform float uOpacity;
      varying float vFade;
      varying vec3 vCol;
      void main() {
        vec2 uv = gl_PointCoord;
        float a = texture2D(uTex, uv).a;
        gl_FragColor = vec4(vCol, a * vFade * uOpacity);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
  });

  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  return pts;
}

function nodeColor(i) {
  const list = window.PORTFOLIO_ACC;
  const keys = ["ice", "mint", "sky", "violet", "lilac", "amber", "ember"];
  return new THREE.Color(list[keys[i] || "ice"]);
}

/* ------------------------------------------------------------ build */

function build() {
  const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.6 : 2);
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isMobile,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x04050a, 0.0085);

  camera = new THREE.PerspectiveCamera(
    isMobile ? 68 : 58,
    window.innerWidth / window.innerHeight,
    0.1,
    320
  );

  /* waypoints ---------------------------------------------------
     Chapters occupy the first 7 nodes. The camera keeps flying past
     the last one, so we append 4 filler waypoints — otherwise the
     end of the page would be a black void behind the contact block.
  */

  const waypoints = [
    [0.95, 1.35, -140],
    [2.4, 0.35, -156],
    [1.1, -1.0, -172],
    [2.1, 1.15, -190],
  ];
  waypoints.forEach((p) => ROUTE_NODES.push(p));

  /* stars ------------------------------------------------------ */
  const count = isMobile ? 1400 : 3200;
  starsFar = makeStars(count, 170);
  starsNear = makeStars(Math.floor(count * 0.35), 40);
  starsNear.material.uniforms.uOpacity.value = 0.75;
  scene.add(starsFar, starsNear);

  /* route curve ------------------------------------------------ */
  lightCurve = new THREE.CatmullRomCurve3(
    ROUTE_NODES.map((p) => new THREE.Vector3(p[0], p[1], p[2]))
  );

  const pts = lightCurve.getPoints(isMobile ? 90 : 180);
  const routeGeo = new THREE.BufferGeometry().setFromPoints(pts);

  const colors = [];
  for (let i = 0; i < pts.length; i++) {
    const f = i / (pts.length - 1);
    const a = nodeColor(Math.min(6, Math.floor(f * 6.999)));
    const b = nodeColor(Math.min(6, Math.floor(f * 6.999) + 1));
    const mix = new THREE.Color().copy(a).lerp(b, (f * 6.999) % 1);
    colors.push(mix.r, mix.g, mix.b);
  }
  routeGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

  route = new THREE.Line(
    routeGeo,
    new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.70,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  scene.add(route);

  // A second, brighter strand: line width is unreliable across GPUs,
  // so we get "thickness" by stacking two lines with different opacity.
  const routeGlow = new THREE.Line(
    routeGeo,
    new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.30,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  routeGlow.scale.set(1.0008, 1.0008, 1.0008);
  scene.add(routeGlow);

  /* gates ------------------------------------------------------ */
  const gateZ = [-6, -16, -27, -37, -48, -58, -69, -79, -90, -101, -113, -124, -133, -142, -152, -163, -175, -187];
  const gateGeo = new THREE.TorusGeometry(1, 0.008, 3, 96);
  gateZ.forEach((z, i) => {
    const m = new THREE.Mesh(
      gateGeo,
      new THREE.MeshBasicMaterial({
        color: nodeColor(i % 7),
        transparent: true,
        opacity: 0.30,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    m.position.set((Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 0.5, z);
    const s = 3.1 + Math.random() * 0.9;
    m.scale.setScalar(s);
    m.rotation.z = Math.random() * Math.PI;
    m.userData.base = 0.30;
    gates.push(m);
    scene.add(m);

    // faint tick marks around each gate
    const tickGeo = new THREE.BufferGeometry();
    const arr = [];
    for (let k = 0; k < 48; k++) {
      const ang = (k / 48) * Math.PI * 2;
      const r1 = s * 0.99;
      const r2 = s * 1.045;
      arr.push(
        Math.cos(ang) * r1, Math.sin(ang) * r1, 0,
        Math.cos(ang) * r2, Math.sin(ang) * r2, 0
      );
    }
    tickGeo.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
    const ticks = new THREE.LineSegments(
      tickGeo,
      new THREE.LineBasicMaterial({
        color: nodeColor(i % 7),
        transparent: true,
        opacity: 0.10,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    ticks.position.copy(m.position);
    ticks.rotation.z = m.rotation.z;
    scene.add(ticks);
  });

  /* chapters nodes -------------------------------------------- */
  const coreGeo = new THREE.IcosahedronGeometry(0.16, 1);
  const shellGeo = new THREE.IcosahedronGeometry(0.40, 0);
  const ringGeo = new THREE.TorusGeometry(0.62, 0.006, 3, 128);

  ROUTE_NODES.forEach((p, i) => {
    const col = nodeColor(i);
    const g = new THREE.Group();
    g.position.set(p[0], p[1], p[2]);

    const core = new THREE.Mesh(
      coreGeo,
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95 })
    );
    g.add(core);

    const shell = new THREE.LineSegments(
      new THREE.EdgesGeometry(shellGeo),
      new THREE.LineBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    g.add(shell);

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: GLOW,
        color: col,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    glow.scale.setScalar(1.85);
    g.add(glow);

    const ringA = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.30,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    ringA.rotation.x = Math.PI / 2.4;
    g.add(ringA);

    const ringB = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    ringB.rotation.y = Math.PI / 3;
    ringB.scale.setScalar(1.28);
    g.add(ringB);

    g.userData = { shell, glow, ringA, ringB, core, phase: Math.random() * Math.PI * 2 };
    nodeGroups.push(g);
    scene.add(g);
  });

  /* terminus ----------------------------------------------------
     The route ends on something rather than nothing: a wide, dim
     ring pair facing the camera, so the last screen has a horizon.
  */
  terminus = new THREE.Group();
  terminus.position.set(1.6, 0.6, -205);

  for (let k = 0; k < 3; k++) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.2 + k * 1.7, 0.006, 3, 160),
      new THREE.MeshBasicMaterial({
        color: k === 0 ? 0x7dd3fc : 0x6f8fc4,
        transparent: true,
        opacity: 0.34 - k * 0.09,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    ring.userData.spin = (k % 2 ? -1 : 1) * (0.03 + k * 0.01);
    terminus.add(ring);
  }

  const core = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: GLOW,
      color: 0x9fd8ff,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  core.scale.setScalar(7);
  terminus.add(core);
  terminus.userData.core = core;

  scene.add(terminus);

  /* comet ------------------------------------------------------ */
  routeCurve = new THREE.CatmullRomCurve3(
    ROUTE_NODES.map((p) => new THREE.Vector3(p[0], p[1], p[2]))
  );

  comet = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: GLOW,
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  comet.scale.setScalar(0.75);
  scene.add(comet);

  cometTail = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: GLOW,
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  cometTail.scale.setScalar(1.4);
  scene.add(cometTail);

  /* camera path ------------------------------------------------ */
  /* The camera path must map scroll progress onto *chapter* positions:
     7 control points for 7 chapters, so scrolling chapter N into view
     parks the camera beside node N. Extra waypoints are appended only
     for the closing stretch, after chapter 7 has been reached. */
  /* Derive the camera rig from the chapter nodes themselves: sit a few
     units beside and slightly behind each node, so scrolling chapter N
     into view always frames node N, whatever the node spacing is. */
  const camPts = ROUTE_NODES.slice(0, CH).map((p, i) => {
    const side = i % 2 === 0 ? -1.25 : 1.15;
    const lift = i % 2 === 0 ? 0.35 : -0.25;
    /* Stand off from the node along +z (towards the start of the route)
       so the node is ahead of the lens at a comfortable distance, and
       offset laterally so the copy column never sits on top of it. */
    return new THREE.Vector3(
      p[0] + side,
      p[1] + lift,
      p[2] + 8.5
    );
  });
  camera.userData.curve = new THREE.CatmullRomCurve3(camPts, false, "catmullrom", 0.5);
  camera.userData.camPts = camPts;
  camera.position.copy(camPts[0]);

  /* intro ------------------------------------------------------ */
  if (!reduceMotion) {
    camera.position.z = camPts[0].z + 14;
  }

  measureAnchors();
  bind();
  animate();

  /* Anchors measured at build time are unreliable: the `.reveal`
     elements are still translated 26px down and the fonts may not have
     settled, so chapter 7's centre reads short — which made every
     chapter past chapter 4 clamp camProg to 1 and freeze the camera.
     Re-measure once the layout has actually stabilised. */
  const remeasure = () => measureAnchors();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(remeasure).catch(() => {});
  }
  window.addEventListener("load", remeasure);
  setTimeout(remeasure, 400);
  setTimeout(remeasure, 1200);
  setTimeout(remeasure, 2600);
  /* Debounced and scoped: observing document.body re-fires on every
     resize-driven layout pass and starves the render loop. Watch the
     first and last chapter only, and coalesce the callbacks. */
  if ("ResizeObserver" in window) {
    let queued = false;
    const ro = new ResizeObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        measureAnchors();
        onResize();
      });
    });
    const first = document.querySelector(".chapter");
    const chapters = document.querySelectorAll(".chapter");
    const last = chapters[chapters.length - 1];
    if (first) ro.observe(first);
    if (last) ro.observe(last);
  }
}

/* ------------------------------------------------------------ input */

function bind() {
  const onPointer = (e) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    pointer.tx = ((e.clientX / w) * 2 - 1) * 0.9;
    pointer.ty = -((e.clientY / h) * 2 - 1) * 0.55;
  };

  if (!isCoarse) {
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerleave", () => {
      pointer.tx = 0;
      pointer.ty = 0;
    });
  }

  window.addEventListener("resize", onResize);
  window.addEventListener("resize", () => {
    setTimeout(measureAnchors, 260);
  });
  window.addEventListener("orientationchange", () => setTimeout(onResize, 160));

  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) {
      clock.getDelta();
      animate();
    } else {
      cancelAnimationFrame(raf);
    }
  });
}

function onResize() {
  if (!renderer || !camera) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.6 : 2);

  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);

  camera.aspect = w / h;
  camera.fov = w > 900 ? 58 : 68;
  camera.updateProjectionMatrix();
}

/* ------------------------------------------------------------ frame */

/* Raw page progress (0..1) — used by the starfield, which should drift
   across the whole document. */
function scrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (max <= 0) return 0;
  return Math.min(1, Math.max(0, window.scrollY / max));
}

/* Chapter-relative progress (0..1) — the camera uses this, so that
   scrolling chapter N into view parks the lens beside node N. The
   chapters occupy only part of the page (hero + profile come first),
   so raw scroll fraction would put the camera far ahead. */
let anchors = { first: 0, last: 1 };

function measureAnchors() {
  const els = document.querySelectorAll(".chapter");
  if (!els.length) return;

  /* offsetTop is relative to the offsetParent, and #timeline-doc is
     position:relative with its own padding — so offsetTop reports 294
     for the first chapter while its real document position is ~2466.
     getBoundingClientRect() + scrollY gives the true document offset. */
  const centre = (el) => {
    const r = el.getBoundingClientRect();
    return r.top + window.scrollY + r.height / 2 - window.innerHeight / 2;
  };

  anchors.first = centre(els[0]);
  anchors.last = centre(els[els.length - 1]);
  if (anchors.last <= anchors.first) anchors.last = anchors.first + 1;
}

function chapterProgress() {
  const span = anchors.last - anchors.first;
  const p = span > 0 ? (window.scrollY - anchors.first) / span : 0;
  return Math.min(1, Math.max(0, p));
}

function animate() {
  raf = requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const time = clock.elapsedTime;

  const prog = scrollProgress();
  const camProg = chapterProgress();

  // camera along the path, eased slightly so ends feel calm
  const cp = camera.userData.curve;
  const t = camProg;

  if (cp) {
    /* Interpolate directly through the control points, one per chapter.
       A CatmullRomCurve3 rounds its ends and never quite reaches the last
       control point, which left chapter 7 behind the lens. Linear-over-
       index guarantees "chapter N in view => camera at rig N". */
    const rig = camera.userData.camPts;
    const nSeg = rig.length - 1;
    const ft = Math.min(0.999999, Math.max(0, t)) * nSeg;
    const i0 = Math.floor(ft);
    const i1 = Math.min(nSeg, i0 + 1);
    const k = ft - i0;

    // NOTE: keep these as independent vectors — tmpV is reused below,
    // and aliasing `pos` to it would silently corrupt the rig position.
    const pos = new THREE.Vector3().copy(rig[i0]).lerp(rig[i1], k);
    const ahead = new THREE.Vector3().copy(rig[i1]).lerp(rig[Math.min(nSeg, i1 + 1)], Math.min(1, k));

    // pointer parallax, damped
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3.2);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3.2);

    const px = isMobile ? -0.55 : -0.15;

    tmpV.set(
      pos.x + px + pointer.x * 0.55,
      pos.y + pointer.y * 0.45,
      pos.z
    );

    // gentle bob so it never feels like a static render
    if (!reduceMotion) {
      tmpV.y += Math.sin(time * 0.55) * 0.045;
      tmpV.x += Math.sin(time * 0.37) * 0.03;
    }

    // asymptotic lerp never quite arrives at the final anchor, which
    // left chapter 7 permanently off-frame. When the target is close
    // (or we are at the very end of the route) snap instead of drift.
    const dist = camera.position.distanceTo(tmpV);
    const rate = dist > 3 ? Math.min(1, dt * 6) : Math.min(1, dt * 14);
    camera.position.lerp(tmpV, camProg > 0.985 ? 1 : rate);

    tmpV2.copy(ahead);
    tmpV2.x += px * 0.4 + pointer.x * 0.28;
    tmpV2.y += pointer.y * 0.22;


    /* On the closing stretch the lens should settle on the final chapter
       node instead of staring past it. nodeGroups also holds the route
       waypoints, so index by the chapter count, not array length. */
    if (camProg > 0.86 && nodeGroups[CH - 1]) {
      const w = Math.min(1, (camProg - 0.86) / 0.14);
      tmpV2.lerp(nodeGroups[CH - 1].position, w);
    }

    camera.lookAt(tmpV2);
  }

  // stars drift
  const drift = reduceMotion ? 0 : 1;
  if (starsFar) starsFar.rotation.y = time * 0.008 * drift + prog * 0.25;
  if (starsNear) {
    starsNear.position.z = prog * 9;
    starsNear.rotation.y = time * 0.02 * drift + prog * 0.5;
  }

  // node pulse + slow spin
  // The camera travels *past* each node, so a node can end up very close
  // (even behind) the lens. Two guards keep that from flooding the screen:
  // fade out when the node is nearly touching, and scale-spike clamp.
  nodeGroups.forEach((g, i) => {
    const u = g.userData;
    const signed = camera.position.z - g.position.z; // >0 means already passed
    const d = Math.abs(signed);
    const near = Math.max(0, 1 - d / 60);
    const tooClose = Math.min(1, Math.max(0, (d - 1.7) / 5.5));
    const passed = signed > 0 ? Math.min(1, Math.max(0, (d - 2) / 9)) : 1;
    const vis = tooClose * passed;
    const pulse = reduceMotion ? 0.6 : 0.55 + Math.sin(time * (1.1 + i * 0.13) + u.phase) * 0.28;

    u.shell.rotation.x += dt * 0.16;
    u.shell.rotation.y += dt * 0.11;
    u.core.scale.setScalar(0.9 + pulse * 0.22);
    u.core.material.opacity = 0.95 * vis;
    u.glow.material.opacity = (0.32 + pulse * 0.42) * (0.35 + near * 0.9) * vis;
    u.glow.scale.setScalar(1.5 + pulse * 0.55 + near * 0.7);
    u.ringA.rotation.z += dt * 0.2;
    u.ringB.rotation.z -= dt * 0.14;
    u.ringA.material.opacity = 0.30 * vis;
    u.ringB.material.opacity = 0.16 * vis;
    u.shell.material.opacity = (0.28 + near * 0.35) * vis;
  });

  // gates fade with distance to camera
  gates.forEach((g, i) => {
    const signed = camera.position.z - g.position.z;
    const d = Math.abs(signed);
    const f = Math.max(0, 1 - d / 46);
    const passedFade = signed > 0 ? Math.min(1, Math.max(0, (d - 2.5) / 10)) : 1;
    g.material.opacity = g.userData.base * f * passedFade;
    if (!reduceMotion) g.rotation.z += dt * (0.02 + i * 0.004);
  });

  if (terminus) {
    terminus.children.forEach((c) => {
      if (c.userData.spin) c.rotation.z += dt * c.userData.spin;
    });
    const dT = Math.abs(terminus.position.z - camera.position.z);
    const tf = Math.max(0, Math.min(1, 1 - dT / 90));
    terminus.userData.core.material.opacity = 0.16 + tf * 0.5;
    terminus.userData.core.scale.setScalar(7 + tf * 6);
  }

  // comet rides the route forever
  if (routeCurve && comet) {
    const ct = reduceMotion ? 0.35 : (time * 0.06) % 1;
    const p = routeCurve.getPointAt(ct);
    comet.position.copy(p);
    const p2 = routeCurve.getPointAt(Math.max(0, ct - 0.045));
    cometTail.position.copy(p2);
    comet.material.opacity = 0.85;
    cometTail.material.opacity = 0.34;
  }

  renderer.render(scene, camera);
}

/* ------------------------------------------------------------ boot */

function init() {
  try {
    build();
  } catch (err) {
    document.body.classList.add("no-webgl");
    if (canvas) canvas.style.display = "none";
    console.warn("[portfolio] WebGL unavailable:", err);
    return;
  }

  // exposed so the DOM layer can re-measure after a language switch
  window.PORTFOLIO_SCENE = {
    refresh() {
      onResize();
      measureAnchors();
    },
    probe() {
      if (!camera) return null;
      return {
        x: +camera.position.x.toFixed(2),
        y: +camera.position.y.toFixed(2),
        z: +camera.position.z.toFixed(2),
      };
    },
  };
}

init();


}

if (THREE) {
  boot3D();
} else {
  document.addEventListener("DOMContentLoaded", function () {
    const el = document.getElementById("bg-canvas");
    if (el) el.style.display = "none";
  });
}
