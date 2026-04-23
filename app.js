/* global L */

function svgDataUri(svg) {
  const normalized = String(svg).trim();

  // Base64 is the most compatible form for SVG data URIs across browsers.
  // btoa expects binary-ish strings, so we UTF-8 encode first.
  const base64 = btoa(unescape(encodeURIComponent(normalized)));
  return `data:image/svg+xml;base64,${base64}`;
}

function makeFortArtwork({ title = "Fort", accent = "#ff8a1f", accent2 = "#d4a037" } = {}) {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#101014"/>
        <stop offset="1" stop-color="#07070a"/>
      </linearGradient>
      <radialGradient id="glow" cx="25%" cy="10%" r="80%">
        <stop offset="0" stop-color="${accent}" stop-opacity=".55"/>
        <stop offset=".65" stop-color="#0b0b0d" stop-opacity="1"/>
      </radialGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffcc66"/>
        <stop offset="1" stop-color="${accent2}"/>
      </linearGradient>
      <filter id="grain" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/>
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .08 0"/>
      </filter>
    </defs>
    <rect width="1600" height="1000" fill="url(#bg)"/>
    <rect width="1600" height="1000" fill="url(#glow)"/>
    <rect width="1600" height="1000" filter="url(#grain)" opacity=".9"/>

    <g opacity=".98">
      <path d="M0 730 C 180 690, 260 610, 420 595 C 610 575, 670 655, 820 640 C 980 625, 1060 535, 1240 555 C 1390 570, 1470 660, 1600 640 L 1600 1000 L 0 1000 Z" fill="#050507"/>
      <path d="M90 710 L 320 625 L 375 680 L 520 600 L 610 670 L 750 585 L 860 670 L 1010 610 L 1120 680 L 1280 600 L 1390 680 L 1540 620 L 1600 650 L 1600 760 L 0 800 Z" fill="#0a0a0d"/>
      <path d="M650 660 L 820 600 L 880 645 L 880 760 L 650 760 Z" fill="#121218"/>
      <path d="M680 660 L 680 610 L 704 592 L 728 610 L 728 660 Z" fill="#1b1b23"/>
      <path d="M796 648 L 796 604 L 820 586 L 844 604 L 844 648 Z" fill="#1b1b23"/>
      <rect x="630" y="755" width="270" height="10" rx="5" fill="url(#gold)" opacity=".6"/>
    </g>

    <g>
      <text x="70" y="135" font-family="Cinzel, serif" font-size="54" fill="url(#gold)">${title}</text>
      <text x="70" y="185" font-family="Inter, sans-serif" font-size="26" fill="rgba(255,255,255,.72)">Swarajya engineering artwork (offline-safe)</text>
    </g>
  </svg>`;
  return svgDataUri(svg);
}

const forts = [
  {
    id: "raigad",
    name: "Raigad Fort",
    shortHistory:
      "Capital of the Maratha Empire under Shivaji Maharaj — a fortified summit designed for governance, defense, and continuity.",
    waterFocus:
      "Multiple cisterns and tanks, protected storage, and monsoon capture points supporting long-term habitation.",
    chips: ["Capital", "Cisterns", "Siege endurance"],
    image: "https://upload.wikimedia.org/wikipedia/commons/9/93/Raigad_Fort-Rigad.JPG",
    hotspots: [
      {
        kind: "water",
        x: 22,
        y: 62,
        title: "Rock-cut Taake",
        text: "Basalt tanks positioned to hold monsoon runoff with reduced evaporation and protected access.",
      },
      {
        kind: "water",
        x: 72,
        y: 58,
        title: "Protected Reservoir",
        text: "Secure storage zones to ensure potable water during siege conditions.",
      },
      {
        kind: "food",
        x: 55,
        y: 78,
        title: "Kothar / Store Rooms",
        text: "Compartmentalized storage areas designed for endurance provisioning.",
      },
    ],
    coords: [18.2344, 73.4409],
  },
  {
    id: "rajgad",
    name: "Rajgad Fort",
    shortHistory:
      "An early seat of power — renowned for vast area, layered defenses, and settlement capacity.",
    waterFocus:
      "Rock-cut tanks and seasonal harvesting channels arranged to support distributed storage across the fort’s zones.",
    chips: ["Rock-cut taake", "Harvesting", "Defensive layers"],
    image: "https://upload.wikimedia.org/wikipedia/commons/5/55/Rajgad_37.JPG",
    hotspots: [
      {
        kind: "water",
        x: 30,
        y: 66,
        title: "Catchment & Channels",
        text: "Terrain-guided channels move rainwater towards storage points across the fort’s zones.",
      },
      {
        kind: "water",
        x: 66,
        y: 60,
        title: "Taake Cluster",
        text: "Distributed rock-cut tanks prevent single-point failure during attacks.",
      },
      {
        kind: "food",
        x: 52,
        y: 80,
        title: "Granary Spaces",
        text: "Dry, defensible rooms for grains and supplies to support long occupation.",
      },
    ],
    coords: [18.2466, 73.6826],
  },
  {
    id: "sinhagad",
    name: "Sinhagad Fort",
    shortHistory:
      "A formidable fort guarding key routes — remembered for strategic battles and resilient fortification.",
    waterFocus:
      "Cistern-based storage and protected access points; rain capture used to sustain garrisons during conflict.",
    chips: ["Route control", "Cisterns", "Garrison support"],
    image: "https://upload.wikimedia.org/wikipedia/commons/1/11/Sinhagad_Fort_-_Pune_-_Maharashtra_-_001.jpg",
    hotspots: [
      {
        kind: "water",
        x: 24,
        y: 64,
        title: "Cistern Access",
        text: "Controlled entry points reduce contamination risk and improve defense.",
      },
      {
        kind: "water",
        x: 72,
        y: 62,
        title: "Storage Tank",
        text: "Rain capture stored close to garrison routes for quick provisioning.",
      },
      {
        kind: "food",
        x: 56,
        y: 82,
        title: "Supply Rooms",
        text: "Distributed stores reduce the risk of total loss under attack.",
      },
    ],
    coords: [18.3663, 73.7559],
  },
  {
    id: "pratapgad",
    name: "Pratapgad Fort",
    shortHistory:
      "A hill fort built for strategic dominance over valleys — associated with decisive moments in Swarajya’s defense.",
    waterFocus:
      "Rainwater directed to tanks; sheltered reservoirs reduced exposure, protecting supply during monsoon and siege.",
    chips: ["Valley dominance", "Reservoirs", "Monsoon design"],
    image: "https://upload.wikimedia.org/wikipedia/commons/0/09/Pratapgad_Fort.JPG",
    hotspots: [
      {
        kind: "water",
        x: 28,
        y: 62,
        title: "Sheltered Water Store",
        text: "Reservoirs positioned to avoid exposure and preserve supply through the monsoon.",
      },
      {
        kind: "water",
        x: 70,
        y: 58,
        title: "Rain Direction",
        text: "Stone channels guide runoff into tanks to reduce wastage.",
      },
      {
        kind: "food",
        x: 52,
        y: 80,
        title: "Kothar",
        text: "Thick stone rooms stabilize temperature and protect grains during siege.",
      },
    ],
    coords: [17.9375, 73.5788],
  },
  {
    id: "torna",
    name: "Torna Fort",
    shortHistory:
      "One of the first major forts captured by Shivaji Maharaj — marking early momentum toward Swarajya.",
    waterFocus:
      "High-altitude storage relied on rock-cut tanks and seasonal collection — critical for sustaining early garrisons.",
    chips: ["Early capture", "High-altitude tanks", "Seasonal storage"],
    image: "https://upload.wikimedia.org/wikipedia/commons/b/be/View_While_Climbing_Torna_Fort.jpg",
    hotspots: [
      {
        kind: "water",
        x: 26,
        y: 60,
        title: "Seasonal Taake",
        text: "High-altitude tanks capture monsoon water; storage planning is critical due to exposure.",
      },
      {
        kind: "water",
        x: 70,
        y: 64,
        title: "Hidden Storage",
        text: "Discreet supply points reduce vulnerability in contested conditions.",
      },
      {
        kind: "food",
        x: 54,
        y: 82,
        title: "Granary / Stores",
        text: "Compact protected rooms to maintain rations for early garrisons.",
      },
    ],
    coords: [18.278, 73.6223],
  },
  {
    id: "janjira",
    name: "Janjira Fort (Murud-Janjira)",
    shortHistory:
      "A legendary sea-fort off the Konkan coast, famed for its maritime defense and near-impenetrable fortification.",
    waterFocus:
      "Sea-fort survival relied on internal freshwater wells/cisterns and protected storage practices — ensuring endurance even when supply lines were threatened.",
    chips: ["Sea fort", "Wells & cisterns", "Maritime strategy"],
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Fort_Janjira_Unconquered.JPG",
    hotspots: [
      {
        kind: "water",
        x: 28,
        y: 58,
        title: "Freshwater Well",
        text: "Critical internal freshwater source within the sea fort to sustain garrison life.",
      },
      {
        kind: "water",
        x: 70,
        y: 62,
        title: "Cistern Storage",
        text: "Protected cisterns reduced loss and contamination, especially in coastal winds and salt spray.",
      },
      {
        kind: "food",
        x: 55,
        y: 80,
        title: "Supply Stores",
        text: "Secure rooms for grains and rations, built for long maritime sieges.",
      },
    ],
    coords: [18.2977, 72.9623],
  },
];

const gallery = [
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/5/55/Rajgad_37.JPG",
    cap: "Fort ridges and layered defenses",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/9/93/Raigad_Fort-Rigad.JPG",
    cap: "Basalt textures — the fort’s living skin",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/1/11/Sinhagad_Fort_-_Pune_-_Maharashtra_-_001.jpg",
    cap: "Monsoon clouds over a hill fort silhouette",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/0/09/Pratapgad_Fort.JPG",
    cap: "Stone corridors and strategic elevation",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Entrance_Torna_Fort.JPG",
    cap: "Reservoir mood — water as strategy",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/5/55/Rajgad_37.JPG",
    cap: "Night watch — endurance and vigilance",
  },
];

function qs(sel, parent = document) {
  return parent.querySelector(sel);
}

function qsa(sel, parent = document) {
  return Array.from(parent.querySelectorAll(sel));
}

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function initWaterSimulation() {
  const toggle = qs("#simToggle");
  const reset = qs("#simReset");
  const slider = qs("#rainSlider");

  const rTaake = qs("#rTaake");
  const rSettling = qs("#rSettling");
  const rReservoir = qs("#rReservoir");

  const flowPath = qs("#flowPath");
  const taakeFill = qs("#taakeFill");
  const settlingFill = qs("#settlingFill");
  const reservoirFill = qs("#reservoirFill");
  const taakeWave = qs("#taakeWave");
  const settlingWave = qs("#settlingWave");
  const reservoirWave = qs("#reservoirWave");

  if (!toggle || !reset || !slider || !flowPath || !taakeFill || !settlingFill || !reservoirFill) return;

  const boxes = {
    taake: { x: 85, y: 165, w: 130, h: 88 },
    settling: { x: 340, y: 310, w: 170, h: 98 },
    reservoir: { x: 660, y: 310, w: 190, h: 98 },
  };

  const setFill = (rect, box, pct) => {
    const clamped = clamp(pct, 0, 100) / 100;
    const fillH = Math.max(2, box.h * clamped);
    const y = box.y + (box.h - fillH);
    rect.setAttribute("y", String(y));
    rect.setAttribute("height", String(fillH));
  };

  const setWave = (path, box, pct, phase, ampPx) => {
    if (!path) return;
    const clamped = clamp(pct, 0, 100) / 100;
    const fillH = Math.max(2, box.h * clamped);
    const waterY = box.y + (box.h - fillH);

    const x0 = box.x;
    const x1 = box.x + box.w;
    const yBase = waterY + 2;

    const amp = Math.max(0.6, Math.min(ampPx, 10));
    const wavelength = box.w / 2.2;

    const sampleCount = 10;
    const pts = [];
    for (let i = 0; i <= sampleCount; i += 1) {
      const x = x0 + (box.w * i) / sampleCount;
      const s = (x - x0) / wavelength + phase;
      const y = yBase + Math.sin(s * Math.PI * 2) * amp;
      pts.push([x, y]);
    }

    const top = `M ${pts.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(" L ")}`;
    const d = `${top} L ${x1} ${(box.y + box.h).toFixed(2)} L ${x0} ${(box.y + box.h).toFixed(2)} Z`;
    path.setAttribute("d", d);
  };

  const setText = (el, v) => {
    if (!el) return;
    el.textContent = `${Math.round(v)}%`;
  };

  const len = flowPath.getTotalLength();

  let running = false;
  let lastT = 0;
  let dropletBudget = 0;
  let dropletBoost = 1;
  let waveT = 0;

  const state = {
    taake: 28,
    settling: 14,
    reservoir: 42,
  };

  const apply = () => {
    setFill(taakeFill, boxes.taake, state.taake);
    setFill(settlingFill, boxes.settling, state.settling);
    setFill(reservoirFill, boxes.reservoir, state.reservoir);
    setText(rTaake, state.taake);
    setText(rSettling, state.settling);
    setText(rReservoir, state.reservoir);

    const rain = Number(slider.value || 0) / 100;
    const amp = (running ? 1.0 : 0.45) * (2.2 + rain * 5.6);
    setWave(taakeWave, boxes.taake, state.taake, waveT * 0.65, amp);
    setWave(settlingWave, boxes.settling, state.settling, waveT * 0.75 + 0.6, amp * 0.85);
    setWave(reservoirWave, boxes.reservoir, state.reservoir, waveT * 0.58 + 1.2, amp * 1.05);
  };

  const makeDrop = () => {
    const droplets = qs("#droplets");
    if (!droplets) return;
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    const r = 2.6 + Math.random() * 2.8;
    c.setAttribute("r", String(r));
    c.setAttribute("fill", "rgba(94,203,255,.92)");
    c.setAttribute("filter", "url(#glow)");
    droplets.appendChild(c);

    const start = performance.now();
    const dur = 1400 + Math.random() * 800;

    const tick = (t) => {
      const p = clamp((t - start) / dur, 0, 1);
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const point = flowPath.getPointAtLength(len * eased);
      c.setAttribute("cx", String(point.x));
      c.setAttribute("cy", String(point.y));
      c.setAttribute("opacity", String(0.9 - p * 0.75));
      if (p < 1) requestAnimationFrame(tick);
      else c.remove();
    };

    requestAnimationFrame(tick);
  };

  const step = (t) => {
    if (!running) return;
    if (!lastT) lastT = t;
    const dt = clamp((t - lastT) / 1000, 0, 0.05);
    lastT = t;

    const rain = Number(slider.value || 0) / 100;
    waveT += dt * (0.8 + rain * 1.4);

    const capture = 18 * rain;
    const toTaake = capture * 0.55;
    const toSettling = capture * 0.30;
    const directToRes = capture * 0.15;

    const settlingToRes = 7.5;
    const taakeToSettling = 4.8;
    const consumption = 3.6;

    state.taake += (toTaake - taakeToSettling) * dt;
    state.settling += (toSettling + taakeToSettling - settlingToRes) * dt;
    state.reservoir += (directToRes + settlingToRes - consumption) * dt;

    state.taake = clamp(state.taake, 0, 100);
    state.settling = clamp(state.settling, 0, 100);
    state.reservoir = clamp(state.reservoir, 0, 100);

    apply();

    dropletBudget += rain * 6.8 * dropletBoost * dt;
    while (dropletBudget > 1) {
      dropletBudget -= 1;
      makeDrop();
    }

    requestAnimationFrame(step);
  };

  const setRunning = (on) => {
    running = on;
    toggle.setAttribute("aria-pressed", on ? "true" : "false");
    toggle.textContent = on ? "Pause" : "Play";
    if (on) {
      lastT = 0;
      requestAnimationFrame(step);
    }
    apply();
  };

  toggle.addEventListener("click", () => {
    setRunning(!running);
  });

  reset.addEventListener("click", () => {
    state.taake = 28;
    state.settling = 14;
    state.reservoir = 42;
    dropletBudget = 0;
    apply();
  });

  slider.addEventListener("input", () => {
    apply();
  });

  apply();

  window.__waterSim = {
    setDropletBoost(mult) {
      dropletBoost = typeof mult === "number" ? clamp(mult, 0.4, 4) : 1;
    },
    getRain() {
      return Number(slider.value || 0);
    },
    setRain(v) {
      slider.value = String(clamp(Number(v) || 0, 0, 100));
      slider.dispatchEvent(new Event("input"));
    },
    toggle() {
      toggle.click();
    },
  };

  // Gentle continuous wave motion even when paused.
  if (!prefersReducedMotion()) {
    const waveLoop = () => {
      const rain = Number(slider.value || 0) / 100;
      const dt = 1 / 60;
      waveT += dt * (running ? (0.8 + rain * 1.4) : 0.35);
      apply();
      requestAnimationFrame(waveLoop);
    };
    requestAnimationFrame(waveLoop);
  }
}

function initCinematicWater() {
  const openBtn = qs("#cinematicOpen");
  const dialog = qs("#cinematicDialog");
  const closeBtn = qs("#cinematicClose");
  const stage = qs("#cinematicStage");
  const playBtn = qs("#cinematicPlay");
  const rain = qs("#cinematicRain");

  const frame = qs(".water-diagram__frame");
  if (!openBtn || !dialog || !closeBtn || !stage || !playBtn || !rain || !frame) return;

  let originalParent = null;
  let originalNext = null;

  const setBoost = (on) => {
    if (window.__waterSim && window.__waterSim.setDropletBoost) {
      window.__waterSim.setDropletBoost(on ? 2.6 : 1);
    }
  };

  const open = () => {
    originalParent = frame.parentElement;
    originalNext = frame.nextElementSibling;
    stage.appendChild(frame);
    setBoost(true);
    rain.value = String(window.__waterSim?.getRain ? window.__waterSim.getRain() : 65);
    dialog.showModal();
  };

  const close = () => {
    if (dialog.open) dialog.close();
  };

  const restore = () => {
    setBoost(false);
    if (!originalParent) return;
    if (originalNext && originalNext.parentElement === originalParent) {
      originalParent.insertBefore(frame, originalNext);
    } else {
      originalParent.appendChild(frame);
    }
  };

  openBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  dialog.addEventListener("cancel", () => close());
  dialog.addEventListener("close", restore);

  playBtn.addEventListener("click", () => {
    if (window.__waterSim && window.__waterSim.toggle) window.__waterSim.toggle();
  });

  rain.addEventListener("input", () => {
    if (window.__waterSim && window.__waterSim.setRain) window.__waterSim.setRain(rain.value);
  });
}

function initLoading() {
  const loading = qs("#loading");
  const bar = qs("#loadingBar");
  if (!loading || !bar) return;

  let p = 0;
  const step = () => {
    p = clamp(p + (6 + Math.random() * 10), 0, 100);
    bar.style.width = `${p}%`;
    if (p >= 100) {
      setTimeout(() => {
        loading.style.opacity = "0";
        loading.style.transition = "opacity .4s ease";
        setTimeout(() => {
          loading.remove();
        }, 420);
      }, 220);
      return;
    }
    requestAnimationFrame(() => setTimeout(step, 50 + Math.random() * 110));
  };

  step();
}

function initReveal() {
  const els = qsa("[data-reveal]");
  if (!els.length) return;

  if (prefersReducedMotion()) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => io.observe(el));
}

function initParallax() {
  const el = qs("[data-parallax]");
  if (!el || prefersReducedMotion()) return;

  const onMove = () => {
    const y = window.scrollY || 0;
    const amt = clamp(y * 0.18, 0, 90);
    el.style.transform = `translate3d(0, ${amt}px, 0)`;
  };

  onMove();
  window.addEventListener("scroll", onMove, { passive: true });
}

function initCounters() {
  const nums = qsa("[data-count]");
  if (!nums.length) return;

  const animate = (el) => {
    const end = Number(el.dataset.count || 0);
    const start = 0;
    const dur = 900;
    const t0 = performance.now();

    const tick = (t) => {
      const p = clamp((t - t0) / dur, 0, 1);
      const v = Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3)));
      el.textContent = String(v);
      if (p < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animate(e.target);
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.65 }
  );

  nums.forEach((n) => io.observe(n));
}

function initForts() {
  const grid = qs("#fortGrid");
  if (!grid) return;

  grid.innerHTML = forts
    .map(
      (f) => `
      <article class="fort-card" data-fort-id="${f.id}" tabindex="0" role="button" aria-label="Open ${f.name} details">
        <img class="fort-card__img" src="${f.image}" alt="${f.name}" loading="lazy" />
        <div class="fort-card__shade" aria-hidden="true"></div>
        <div class="fort-card__body">
          <h3 class="fort-card__title">${f.name}</h3>
          <div class="fort-card__meta">${f.waterFocus}</div>
          <div class="fort-card__chips">${f.chips.map((c) => `<span class="chip">${c}</span>`).join("")}</div>
        </div>
      </article>
    `
    )
    .join("");

  const modal = qs("#fortModal");
  const media = qs("#modalMedia");
  const kicker = qs("#modalKicker");
  const title = qs("#modalTitle");
  const text = qs("#modalText");
  const chips = qs("#modalChips");

  if (!modal || !media || !kicker || !title || !text || !chips) return;

  const open = (f) => {
    const overlay = (f.hotspots || [])
      .map((h) => {
        const isFood = h.kind === "food";
        const kicker = isFood ? "Food Storage" : "Water Storage";
        const cls = isFood ? "pin pin--food" : "pin";
        return `
          <div class="${cls}" style="left:${h.x}%; top:${h.y}%">
            <div class="pin__dot" aria-hidden="true"></div>
            <div class="pin__label">
              <div class="pin__kicker">${kicker}</div>
              <div class="pin__title">${h.title}</div>
              <div class="pin__text">${h.text}</div>
            </div>
          </div>
        `;
      })
      .join("");

    media.innerHTML = `
      <img src="${f.image}" alt="${f.name}" />
      <div class="overlay-dim" aria-hidden="true"></div>
      <div class="storage-overlay" id="storageOverlay" hidden>
        ${overlay}
      </div>
      <button class="overlay-toggle" id="overlayToggle" type="button" aria-pressed="false">Show Storage Overlay</button>
    `;

    kicker.textContent = "Fort Profile • Water & Survival";
    title.textContent = f.name;
    text.textContent = `${f.shortHistory} ${f.waterFocus}`;
    chips.innerHTML = f.chips.map((c) => `<span class="chip">${c}</span>`).join("");
    modal.showModal();

    const t = qs("#overlayToggle", media);
    const o = qs("#storageOverlay", media);
    if (t && o) {
      t.addEventListener("click", () => {
        const on = t.getAttribute("aria-pressed") !== "true";
        t.setAttribute("aria-pressed", on ? "true" : "false");
        t.textContent = on ? "Hide Storage Overlay" : "Show Storage Overlay";
        o.hidden = !on;
      });
    }
  };

  const close = () => {
    if (modal.open) modal.close();
  };

  grid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-fort-id]");
    if (!card) return;
    const f = forts.find((x) => x.id === card.dataset.fortId);
    if (f) open(f);
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest("[data-fort-id]");
    if (!card) return;
    e.preventDefault();
    const f = forts.find((x) => x.id === card.dataset.fortId);
    if (f) open(f);
  });

  modal.addEventListener("click", (e) => {
    const target = e.target;
    if (target && target.matches("[data-modal-close]")) close();
  });

  qsa("[data-modal-close]", modal).forEach((btn) => {
    btn.addEventListener("click", close);
  });

  modal.addEventListener("cancel", () => close());
}

function initWaterAnimation() {
  const svg = qs(".water-svg");
  const flowPath = qs("#flowPath");
  const droplets = qs("#droplets");
  const taakeFill = qs("#taakeFill");
  const settlingFill = qs("#settlingFill");
  const reservoirFill = qs("#reservoirFill");

  if (!svg || !flowPath || !droplets) return;

  const len = flowPath.getTotalLength();
  flowPath.style.strokeDasharray = `${len}`;
  flowPath.style.strokeDashoffset = `${len * 0.35}`;

  if (prefersReducedMotion()) return;

  const makeDrop = () => {
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    const r = 3 + Math.random() * 3;
    c.setAttribute("r", String(r));
    c.setAttribute("fill", "rgba(94,203,255,.92)");
    c.setAttribute("filter", "url(#glow)");

    const start = performance.now();
    const dur = 2100 + Math.random() * 1400;

    const tick = (t) => {
      const p = clamp((t - start) / dur, 0, 1);
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const point = flowPath.getPointAtLength(len * eased);
      c.setAttribute("cx", String(point.x));
      c.setAttribute("cy", String(point.y));
      c.setAttribute("opacity", String(0.9 - p * 0.7));
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        c.remove();
      }
    };

    droplets.appendChild(c);
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const interval = setInterval(makeDrop, 260);
          e.target.dataset.intervalId = String(interval);
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  io.observe(svg);
}

function initWaterExplorer() {
  const panel = qs("#waterPanel");
  const buttons = qsa("[data-water-system]");
  const svg = qs(".water-svg");
  const taakeFill = qs("#taakeFill");
  const settlingFill = qs("#settlingFill");
  const reservoirFill = qs("#reservoirFill");

  if (!panel || !buttons.length) return;

  const systems = {
    rain: {
      kicker: "Capture",
      title: "Rain Capture & Channeling",
      text:
        "Courtyards, slopes, and stone channels guided monsoon runoff into protected storage points — turning terrain into infrastructure.",
      level: 72,
      fills: { taake: 50, settling: 22, reservoir: 60 },
    },
    taake: {
      kicker: "Storage",
      title: "Rock-cut Tanks (Taake)",
      text:
        "Basalt-cut tanks minimized evaporation and improved water quality. Many were stepped, covered, and positioned for controlled access.",
      level: 86,
      fills: { taake: 86, settling: 28, reservoir: 54 },
    },
    settling: {
      kicker: "Purification",
      title: "Settling Zones",
      text:
        "Settling areas slowed flow so sediment dropped before the final store — improving longevity and taste during long sieges.",
      level: 58,
      fills: { taake: 58, settling: 62, reservoir: 48 },
    },
    reservoir: {
      kicker: "Security",
      title: "Underground Reservoirs",
      text:
        "Subsurface storage stabilized temperature and reduced contamination risk. Access points were engineered to be defensible and discreet.",
      level: 92,
      fills: { taake: 64, settling: 36, reservoir: 92 },
    },
    filtration: {
      kicker: "Resilience",
      title: "Natural Filtration",
      text:
        "Gravity-fed filtration through stone/sand layers reduced turbidity. Maintenance-friendly layouts kept systems functional across seasons.",
      level: 66,
      fills: { taake: 54, settling: 70, reservoir: 66 },
    },
  };

  const setSvgFill = (rect, box, pct) => {
    if (!rect) return;
    const h = box.h;
    const clamped = clamp(pct, 0, 100) / 100;
    const fillH = Math.max(2, h * clamped);
    const y = box.y + (h - fillH);
    rect.setAttribute("y", String(y));
    rect.setAttribute("height", String(fillH));
  };

  const boxes = {
    taake: { x: 85, y: 165, w: 130, h: 88 },
    settling: { x: 340, y: 310, w: 170, h: 98 },
    reservoir: { x: 660, y: 310, w: 190, h: 98 },
  };

  const renderPanel = (sysKey) => {
    const s = systems[sysKey] || systems.rain;
    panel.innerHTML = `
      <div class="water-panel__kicker">${s.kicker} • Interactive</div>
      <div class="water-panel__title">${s.title}</div>
      <div class="water-panel__text">${s.text}</div>
      <div class="water-panel__meter">
        <div class="meter" aria-label="System strength">
          <div class="meter__fill" style="width:${s.level}%"></div>
        </div>
        <div class="meter__label">${s.level}%</div>
      </div>
    `;

    setSvgFill(taakeFill, boxes.taake, s.fills.taake);
    setSvgFill(settlingFill, boxes.settling, s.fills.settling);
    setSvgFill(reservoirFill, boxes.reservoir, s.fills.reservoir);

    if (svg && !prefersReducedMotion()) {
      svg.style.transformOrigin = "center";
      svg.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.012)" },
          { transform: "scale(1)" },
        ],
        { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" }
      );
    }
  };

  const setActive = (key) => {
    buttons.forEach((b) => {
      const on = b.dataset.waterSystem === key;
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    renderPanel(key);
  };

  buttons.forEach((b) => {
    b.addEventListener("click", () => setActive(b.dataset.waterSystem));
  });

  // Initial
  const initial = buttons.find((b) => b.getAttribute("aria-selected") === "true")?.dataset.waterSystem || "rain";
  renderPanel(initial);

  // Add a subtle automatic filling animation when the section becomes visible.
  const section = qs("#water");
  if (section && !prefersReducedMotion()) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          // Nudge to reservoir mode for a "wow" moment.
          setTimeout(() => setActive("reservoir"), 650);
          io.unobserve(e.target);
        });
      },
      { threshold: 0.35 }
    );
    io.observe(section);
  }
}

function initMap() {
  const el = qs("#leafletMap");
  if (!el) return;

  const panel = qs("#mapPanel");
  const updatePanel = (f) => {
    if (!panel) return;
    panel.innerHTML = `
      <div class="map-panel__title">${f.name}</div>
      <div class="map-panel__text"><strong>History:</strong> ${f.shortHistory}</div>
      <div class="map-panel__text"><strong>Water systems:</strong> ${f.waterFocus}</div>
    `;
  };

  // If Leaflet isn't available (offline/no CDN), render a premium fallback list that remains interactive.
  if (typeof L === "undefined") {
    el.innerHTML = `
      <div style="height:100%;padding:16px;display:grid;align-content:start;gap:12px;background:radial-gradient(700px 420px at 20% 20%, rgba(255,138,31,.12), transparent 60%), rgba(0,0,0,.25)">
        <div style="font-family:var(--font-title);letter-spacing:.6px;font-size:18px">Map Unavailable</div>
        <div style="color:rgba(255,255,255,.65);line-height:1.55;font-size:13px">
          The interactive map requires internet access to load Leaflet and map tiles. You can still explore fort locations below.
        </div>
        <div id="mapFallbackList" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px"></div>
      </div>
    `;

    const list = qs("#mapFallbackList", el);
    if (list) {
      list.innerHTML = forts
        .map(
          (f) => `
          <button type="button" data-fallback-fort="${f.id}" style="text-align:left;border-radius:16px;border:1px solid rgba(212,160,55,.18);background:rgba(10,10,12,.35);color:rgba(255,255,255,.86);padding:12px;cursor:pointer">
            <div style="font-family:var(--font-title);letter-spacing:.6px">${f.name}</div>
            <div style="margin-top:6px;color:rgba(255,255,255,.62);font-size:12px;line-height:1.4">${f.coords[0].toFixed(3)}, ${f.coords[1].toFixed(3)}</div>
          </button>
        `
        )
        .join("");

      list.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-fallback-fort]");
        if (!btn) return;
        const f = forts.find((x) => x.id === btn.dataset.fallbackFort);
        if (f) updatePanel(f);
      });
    }

    return;
  }

  const map = L.map(el, {
    zoomControl: true,
    scrollWheelZoom: false,
  }).setView([18.35, 73.65], 8);

  const tileProviders = [
    {
      name: "OpenStreetMap",
      url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      attribution: "© OpenStreetMap contributors",
    },
    {
      name: "Wikimedia",
      url: "https://maps.wikimedia.org/osm-intl/{z}/{x}/{y}.png",
      attribution: "© OpenStreetMap contributors, © Wikimedia",
    },
    {
      name: "Carto",
      url: "https://cartodb-basemaps-{s}.global.ssl.fastly.net/dark_all/{z}/{x}/{y}.png",
      attribution: "© OpenStreetMap contributors, © CARTO",
    },
  ];

  let providerIndex = 0;
  let tiles = null;
  let errorCount = 0;

  const setPanelNotice = (msg) => {
    if (!panel) return;
    const existingTitle = panel.querySelector(".map-panel__title")?.textContent || "Select a fort";
    const existingText = panel.querySelector(".map-panel__text")?.textContent || "Click a marker to view details.";
    panel.innerHTML = `
      <div class="map-panel__title">${existingTitle}</div>
      <div class="map-panel__text">${existingText}</div>
      <div class="map-panel__text"><strong>Map tiles:</strong> ${msg}</div>
    `;
  };

  const mountTiles = () => {
    if (tiles) {
      tiles.off();
      map.removeLayer(tiles);
      tiles = null;
    }

    errorCount = 0;
    const p = tileProviders[providerIndex];
    tiles = L.tileLayer(p.url, { attribution: p.attribution, maxZoom: 18 });

    tiles.on("tileerror", () => {
      errorCount += 1;
      if (errorCount === 1) {
        setPanelNotice(`Blocked or unavailable (${p.name}). Trying fallback…`);
      }
      if (errorCount >= 6) {
        providerIndex += 1;
        if (providerIndex < tileProviders.length) {
          mountTiles();
        } else {
          setPanelNotice("Blocked on this network. Markers still work, but the basemap cannot load.");
        }
      }
    });

    tiles.on("load", () => {
      const ok = tileProviders[providerIndex];
      setPanelNotice(`Loaded (${ok.name}).`);
    });

    tiles.addTo(map);
  };

  mountTiles();

  const icon = L.divIcon({
    className: "",
    html: `
      <div class="fort-marker" aria-hidden="true">
        <div class="fort-marker__pulse"></div>
        <div class="fort-marker__dot"></div>
        <div class="fort-marker__flag"></div>
      </div>
    `,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });

  const markers = [];

  forts.forEach((f) => {
    const marker = L.marker(f.coords, { icon }).addTo(map);
    marker.on("click", () => updatePanel(f));
    marker.bindTooltip(f.name, { direction: "top", opacity: 0.9 });
    markers.push(marker);
  });

  // Creative: Swarajya route line connecting forts (conceptual journey)
  const routeLatLngs = forts.map((f) => f.coords);
  const route = L.polyline(routeLatLngs, {
    color: "rgba(94,203,255,.85)",
    weight: 4,
    opacity: 0.85,
    dashArray: "10 10",
  });

  let routeOn = false;

  const applyRouteClass = () => {
    if (!route._path) return;
    route._path.classList.toggle("route-line", routeOn);
  };

  route.on("add", applyRouteClass);

  // Swarajya themed control
  const Control = L.Control.extend({
    onAdd() {
      const div = L.DomUtil.create("div", "swarajya-control");
      div.innerHTML = `
        <div class="swarajya-control__title">Swarajya Map Mode</div>
        <div class="swarajya-control__sub">Toggle the conceptual route and fly across key forts.</div>
        <button type="button" class="swarajya-control__btn is-off" id="routeToggle">Show Route</button>
        <button type="button" class="swarajya-control__btn" id="flyAll" style="margin-top:8px">Fly to Forts</button>
      `;
      return div;
    },
  });

  const c = new Control({ position: "topleft" });
  c.addTo(map);

  // Prevent map drag when interacting with control
  const controlEl = qs(".swarajya-control", el.parentElement);
  if (controlEl) {
    L.DomEvent.disableClickPropagation(controlEl);
    L.DomEvent.disableScrollPropagation(controlEl);
  }

  const btn = document.getElementById("routeToggle");
  const fly = document.getElementById("flyAll");

  if (btn) {
    btn.addEventListener("click", () => {
      routeOn = !routeOn;
      if (routeOn) {
        route.addTo(map);
        applyRouteClass();
        btn.classList.remove("is-off");
        btn.textContent = "Hide Route";
      } else {
        map.removeLayer(route);
        btn.classList.add("is-off");
        btn.textContent = "Show Route";
      }
    });
  }

  if (fly) {
    fly.addEventListener("click", () => {
      const group = L.featureGroup(markers);
      map.fitBounds(group.getBounds().pad(0.25));
    });
  }
}

function initGallery() {
  const grid = qs("#galleryGrid");
  if (!grid) return;

  grid.innerHTML = gallery
    .map(
      (g, i) => `
      <figure class="gallery-item" data-gallery-index="${i}" tabindex="0" role="button" aria-label="Open gallery image">
        <img class="gallery-item__img" src="${g.src}" alt="${g.cap}" loading="lazy" />
        <figcaption class="gallery-item__cap">${g.cap}</figcaption>
      </figure>
    `
    )
    .join("");

  const lightbox = qs("#lightbox");
  const img = qs("#lightboxImg");
  const cap = qs("#lightboxCaption");
  if (!lightbox || !img || !cap) return;

  const open = (i) => {
    const item = gallery[i];
    if (!item) return;
    img.src = item.src;
    img.alt = item.cap;
    cap.textContent = item.cap;
    lightbox.showModal();
  };

  const close = () => {
    if (lightbox.open) lightbox.close();
  };

  grid.addEventListener("click", (e) => {
    const fig = e.target.closest("[data-gallery-index]");
    if (!fig) return;
    open(Number(fig.dataset.galleryIndex));
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const fig = e.target.closest("[data-gallery-index]");
    if (!fig) return;
    e.preventDefault();
    open(Number(fig.dataset.galleryIndex));
  });

  qsa("[data-lightbox-close]", lightbox).forEach((btn) => btn.addEventListener("click", close));
  lightbox.addEventListener("cancel", () => close());
}

function initSound() {
  const btn = qs("#soundToggle");
  const audio = qs("#ambience");
  if (!btn || !audio) return;

  const srcEl = audio.querySelector("source");
  const hasAudioSource = Boolean(srcEl && srcEl.getAttribute("src"));

  // Offline ambience fallback (no external MP3 needed)
  let ctx = null;
  let osc1 = null;
  let osc2 = null;
  let noiseSrc = null;
  let master = null;
  let filter = null;

  const startSynth = async () => {
    if (ctx && ctx.state === "running") return;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctx) {
      ctx = new AudioCtx();

      master = ctx.createGain();
      master.gain.value = 0.0;
      master.connect(ctx.destination);

      filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 600;
      filter.Q.value = 0.7;
      filter.connect(master);

      osc1 = ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.value = 54;
      osc1.connect(filter);

      osc2 = ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.value = 108;
      const osc2Gain = ctx.createGain();
      osc2Gain.gain.value = 0.12;
      osc2.connect(osc2Gain);
      osc2Gain.connect(filter);

      // Soft wind noise
      const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < data.length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * 0.18;
      }
      noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      noiseSrc.loop = true;
      const noiseGain = ctx.createGain();
      noiseGain.gain.value = 0.22;
      noiseSrc.connect(noiseGain);
      noiseGain.connect(filter);

      osc1.start();
      osc2.start();
      noiseSrc.start();
    }

    try {
      await ctx.resume();
    } catch (_) {
      // ignore
    }

    // Fade in
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0.22, now + 0.35);
  };

  const stopSynth = () => {
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(0.0, now + 0.25);
    setTimeout(() => {
      if (ctx && ctx.state === "running") {
        ctx.suspend().catch(() => {});
      }
    }, 280);
  };

  const stateKey = "swarajya_ambience";
  const saved = window.localStorage.getItem(stateKey);
  if (saved === "on") {
    btn.setAttribute("aria-pressed", "true");
  }

  const setOn = async (on) => {
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    window.localStorage.setItem(stateKey, on ? "on" : "off");

    if (!on) {
      if (hasAudioSource) audio.pause();
      stopSynth();
      return;
    }

    if (hasAudioSource) {
      try {
        audio.volume = 0.45;
        await audio.play();
      } catch (_) {
        btn.setAttribute("aria-pressed", "false");
        window.localStorage.setItem(stateKey, "off");
      }
      return;
    }

    await startSynth();
  };

  btn.addEventListener("click", () => {
    const on = btn.getAttribute("aria-pressed") !== "true";
    setOn(on);
  });

  // If the user previously enabled ambience but no audio source exists, use the synth.
  if (saved === "on" && !hasAudioSource) {
    setOn(true);
  }
}

function initPulse() {
  const btn = qs("#themePulse");
  if (!btn) return;
  btn.addEventListener("click", () => {
    document.body.classList.toggle("cinematic-pulse");
  });
}

function initTimelineDrag() {
  const track = qs("#timelineTrack");
  if (!track) return;

  let isDown = false;
  let startX = 0;
  let startScroll = 0;

  track.addEventListener("pointerdown", (e) => {
    isDown = true;
    startX = e.clientX;
    startScroll = track.scrollLeft;
    track.setPointerCapture(e.pointerId);
  });

  track.addEventListener("pointermove", (e) => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    track.scrollLeft = startScroll - dx;
  });

  track.addEventListener("pointerup", () => {
    isDown = false;
  });

  track.addEventListener("pointercancel", () => {
    isDown = false;
  });
}

function initTopbarActive() {
  const links = qsa(".nav__link");
  const ids = links
    .map((a) => a.getAttribute("href"))
    .filter(Boolean)
    .map((h) => h.replace("#", ""));

  const sections = ids.map((id) => qs(`#${id}`)).filter(Boolean);
  if (!sections.length) return;

  const setActive = (id) => {
    links.forEach((a) => {
      const h = a.getAttribute("href");
      const on = h === `#${id}`;
      a.style.background = on ? "rgba(255,138,31,.12)" : "transparent";
      a.style.color = on ? "rgba(255,255,255,.95)" : "rgba(255,255,255,.78)";
    });
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))
        .slice(0, 1)
        .forEach((e) => setActive(e.target.id));
    },
    { threshold: [0.2, 0.35, 0.5] }
  );

  sections.forEach((s) => io.observe(s));
}

function boot() {
  initLoading();
  initReveal();
  initParallax();
  initCounters();
  initForts();
  initWaterAnimation();
  initWaterExplorer();
  initWaterSimulation();
  initCinematicWater();
  initTimelineDrag();
  initMap();
  initGallery();
  initSound();
  initPulse();
  initTopbarActive();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
