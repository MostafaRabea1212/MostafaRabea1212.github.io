(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  /* =========================================================================
     1. Floating Centered Morph Navbar
     ========================================================================= */
  const floatingNav = document.getElementById('floatingNav');
  const navToggle = document.getElementById('navToggle');
  const fnavMenu = document.getElementById('fnavMenu');

  function setNavOpen(open) {
    floatingNav?.classList.toggle('open', open);
    navToggle?.setAttribute('aria-expanded', String(open));
    fnavMenu?.setAttribute('aria-hidden', String(!open));
  }

  navToggle?.addEventListener('click', (e) => {
    e.stopPropagation();
    setNavOpen(!floatingNav.classList.contains('open'));
  });
  document.querySelectorAll('.fnav-pill').forEach((link) => link.addEventListener('click', () => setNavOpen(false)));
  document.addEventListener('click', (e) => {
    if (floatingNav?.classList.contains('open') && !floatingNav.contains(e.target)) setNavOpen(false);
  });

  /* =========================================================================
     2. Viewport Visibility Tracker (Only Animate What's Near/On Screen -> 60fps!)
     ========================================================================= */
  const visibleMap = new WeakMap();
  const visObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries) => entries.forEach((e) => visibleMap.set(e.target, e.isIntersecting)),
        { rootMargin: '220px 0px 220px 0px' }
      )
    : null;

  function trackVis(el, initial = true) {
    if (!el) return;
    visibleMap.set(el, initial);
    visObserver?.observe(el);
  }
  const isVis = (el) => !el || visibleMap.get(el) !== false;

  /* =========================================================================
     3. Interactive Hero Constellation Canvas (Viewport-Culled, Zero Waste)
     ========================================================================= */
  const heroSection = document.getElementById('hero-section');
  const canvas = document.getElementById('constellationCanvas');
  const heroStar = document.getElementById('heroStar');
  const heroBolt = document.getElementById('heroBolt');
  let cCtx = null;
  let cW = 0;
  let cH = 0;
  let cNodes = [];
  const mouse = { x: -9999, y: -9999 };
  const mouseNorm = { x: 0, y: 0 };
  const smoothMouse = { x: 0, y: 0 };

  trackVis(heroSection, true);

  function initCanvas() {
    if (!canvas || !heroSection) return;
    const rect = heroSection.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cW = rect.width;
    cH = rect.height;
    canvas.width = Math.round(cW * dpr);
    canvas.height = Math.round(cH * dpr);
    cCtx = canvas.getContext('2d');
    cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = cW < 720 ? 14 : Math.min(24, Math.max(15, Math.floor((cW * cH) / 52000)));
    cNodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * cW,
      y: Math.random() * cH,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: i % 5 === 0 ? 3.1 : 2.4,
      coral: i % 5 === 0,
      ringed: i % 5 === 0 && i % 10 === 0,
      phase: Math.random() * Math.PI * 2
    }));
  }

  if (heroSection && !isTouchDevice) {
    heroSection.addEventListener('mousemove', (e) => {
      const r = heroSection.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouseNorm.x = (mouse.x / Math.max(1, cW) - 0.5) * 2;
      mouseNorm.y = (mouse.y / Math.max(1, cH) - 0.5) * 2;
    }, { passive: true });
    heroSection.addEventListener('mouseleave', () => {
      mouse.x = -9999; mouse.y = -9999; mouseNorm.x = 0; mouseNorm.y = 0;
    });
  }

  initCanvas();

  function renderHeroFrame(t) {
    if (!cCtx || !isVis(heroSection)) return;
    cCtx.clearRect(0, 0, cW, cH);
    const maxDist = cW < 720 ? 135 : 170;

    for (let i = 0; i < cNodes.length; i++) {
      const n = cNodes[i];
      if (!reducedMotion) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 10 || n.x > cW - 10) n.vx *= -1;
        if (n.y < 10 || n.y > cH - 10) n.vy *= -1;
        if (mouse.x > -900) {
          const dxm = mouse.x - n.x;
          const dym = mouse.y - n.y;
          const dm = Math.hypot(dxm, dym);
          if (dm < 120 && dm > 1) {
            n.x -= (dxm / dm) * 0.34;
            n.y -= (dym / dm) * 0.34;
          }
        }
      }
      for (let j = i + 1; j < cNodes.length; j++) {
        const o = cNodes[j];
        const d = Math.hypot(n.x - o.x, n.y - o.y);
        if (d < maxDist) {
          cCtx.beginPath();
          cCtx.moveTo(n.x, n.y);
          cCtx.lineTo(o.x, o.y);
          cCtx.strokeStyle = `rgba(17,17,17,${((1 - d / maxDist) * 0.13).toFixed(3)})`;
          cCtx.lineWidth = 0.85;
          cCtx.stroke();
        }
      }
    }

    for (const n of cNodes) {
      if (n.ringed) {
        const pulse = 8 + Math.sin(t * 0.0023 + n.phase) * 2.5;
        cCtx.beginPath();
        cCtx.arc(n.x, n.y, pulse, 0, Math.PI * 2);
        cCtx.strokeStyle = 'rgba(235,77,109,0.28)';
        cCtx.lineWidth = 1.2;
        cCtx.stroke();
      }
      cCtx.beginPath();
      cCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      cCtx.fillStyle = n.coral ? '#eb4d6d' : 'rgba(17,17,17,0.56)';
      cCtx.fill();
    }

    if (!reducedMotion && heroStar && heroBolt) {
      smoothMouse.x = lerp(smoothMouse.x, mouseNorm.x, 0.06);
      smoothMouse.y = lerp(smoothMouse.y, mouseNorm.y, 0.06);
      const fy1 = Math.sin(t * 0.0014) * 6.5;
      const fy2 = Math.cos(t * 0.0013) * 7.5;
      heroStar.style.transform = `translate3d(${(-smoothMouse.x * 9).toFixed(1)}px, ${(fy1 - smoothMouse.y * 7).toFixed(1)}px, 0) rotate(${(-2 + Math.sin(t * 0.001) * 3).toFixed(2)}deg)`;
      heroBolt.style.transform = `translate3d(${(smoothMouse.x * 11).toFixed(1)}px, ${(fy2 + smoothMouse.y * 8).toFixed(1)}px, 0) rotate(${(3 + Math.cos(t * 0.0011) * 3).toFixed(2)}deg)`;
    }
  }

  /* =========================================================================
     4. SINGLE CONTINUOUS 3D 180° PORTRAIT FLIP — ACTIVE ON DESKTOP & MOBILE!!
     ========================================================================= */
  const heroBioWrapper = document.getElementById('heroBioWrapper');
  const flyingStage = document.getElementById('flyingPortraitStage');
  const flyingCard = document.getElementById('flyingPortraitCard');
  const heroSlot = document.getElementById('heroPortraitSlot');
  const bioSlot = document.getElementById('bioPortraitSlot');

  trackVis(heroBioWrapper, true);

  let slotGeom = null;
  let flipCurrentP = -1;
  let flipTargetP = 0;

  function measurePortraitSlots() {
    if (!heroBioWrapper || !heroSlot || !bioSlot) return;
    const wrapRect = heroBioWrapper.getBoundingClientRect();
    const hRect = heroSlot.getBoundingClientRect();
    const bRect = bioSlot.getBoundingClientRect();
    const vh = window.innerHeight;
    const endCenterY = (bRect.top - wrapRect.top) + bRect.height * 0.5;
    // Flip finishes cleanly right when Bio portrait reaches the visual center of viewport!
    const scrollSpan = Math.max(260, endCenterY - vh * 0.52);

    slotGeom = {
      start: { x: hRect.left - wrapRect.left, y: hRect.top - wrapRect.top, w: hRect.width, h: hRect.height },
      end: { x: bRect.left - wrapRect.left, y: bRect.top - wrapRect.top, w: bRect.width, h: bRect.height },
      scrollSpan
    };
  }

  function applyPortraitFlip(p) {
    if (!slotGeom || !flyingStage || !flyingCard) return;
    const ep = easeInOutCubic(p);
    const x = lerp(slotGeom.start.x, slotGeom.end.x, ep);
    const y = lerp(slotGeom.start.y, slotGeom.end.y, ep);
    const w = lerp(slotGeom.start.w, slotGeom.end.w, ep);
    const h = lerp(slotGeom.start.h, slotGeom.end.h, ep);
    const radius = lerp(14, 18, ep);

    const rotY = ep * 180;
    const arriveTilt = Math.sin(p * Math.PI) * 5;
    const settleTiltY = p > 0.72 ? (1 - p) * -16 : 0;

    flyingStage.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    flyingStage.style.width = `${w.toFixed(2)}px`;
    flyingStage.style.height = `${h.toFixed(2)}px`;
    flyingCard.style.borderRadius = `${radius.toFixed(1)}px`;
    flyingCard.style.transform = `rotateY(${(rotY + settleTiltY).toFixed(2)}deg) rotateX(${arriveTilt.toFixed(2)}deg)`;
  }

  /* =========================================================================
     5. Quote Scrub + Experience Coral Bar + Mobile Active Row Highlight
     ========================================================================= */
  const quoteSection = document.getElementById('quote-section');
  const quoteEl = document.getElementById('quoteText');
  let quoteWords = [];
  if (quoteEl) {
    const raw = (quoteEl.dataset.text || quoteEl.textContent || '').trim();
    quoteEl.innerHTML = raw.split(/\s+/).map((w) => `<span class="quote-word">${w}</span>`).join(' ');
    quoteWords = Array.from(quoteEl.querySelectorAll('.quote-word'));
  }
  trackVis(quoteSection, false);

  const expSection = document.getElementById('experience');
  const expTimeline = document.getElementById('expTimeline');
  const expProgressBar = document.getElementById('expProgressBar');
  trackVis(expSection, false);

  let quoteCurrentP = -1;
  let quoteTargetP = 0;
  let expCurrentP = -1;
  let expTargetP = 0;
  let expRowsCache = [];

  function updateScrollTargets() {
    const vh = window.innerHeight;
    if (slotGeom) {
      flipTargetP = clamp(window.scrollY / slotGeom.scrollSpan, 0, 1);
    }
    if (quoteSection && isVis(quoteSection)) {
      const r = quoteSection.getBoundingClientRect();
      quoteTargetP = clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
    }
    if (expTimeline && isVis(expSection)) {
      const r = expTimeline.getBoundingClientRect();
      expTargetP = clamp((vh * 0.65 - r.top) / Math.max(1, r.height), 0, 1);

      // On touch mobile devices (no hover), smoothly highlight the row passing center focus band!
      if (isTouchDevice && expRowsCache.length) {
        const focusY = vh * 0.52;
        let closestRow = null;
        let closestDist = 140;
        for (const row of expRowsCache) {
          const rr = row.getBoundingClientRect();
          const mid = rr.top + rr.height * 0.5;
          const dist = Math.abs(mid - focusY);
          if (dist < closestDist) {
            closestDist = dist;
            closestRow = row;
          }
        }
        for (const row of expRowsCache) {
          row.classList.toggle('is-active', row === closestRow);
        }
      }
    }
  }

  /* =========================================================================
     6. Unified GPU Marquee Registry (ZERO Layout Thrashing, Full Touch Swipe!)
     ========================================================================= */
  const marqueeControllers = [];

  function registerGpuMarquee({ container, track, dir = -1, speed = 0.5, draggable = false }) {
    if (!container || !track) return;
    trackVis(container, false);

    const ctrl = {
      container,
      track,
      dir,
      baseSpeed: speed,
      curSpeed: speed,
      targetSpeed: speed,
      offset: 0,
      loopWidth: 0,
      dragging: false,
      moved: false
    };

    ctrl.measure = () => {
      ctrl.loopWidth = track.scrollWidth / 3;
      if (ctrl.loopWidth > 0 && ctrl.offset === 0) {
        ctrl.offset = -ctrl.loopWidth;
      }
    };

    if (!isTouchDevice) {
      container.addEventListener('mouseenter', () => { ctrl.targetSpeed = ctrl.baseSpeed * 0.2; });
      container.addEventListener('mouseleave', () => { ctrl.targetSpeed = ctrl.baseSpeed; });
    }

    if (draggable) {
      let startX = 0;
      let startY = 0;
      let startOffset = 0;
      let axisLocked = null; // 'x' | 'y' | null

      container.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        ctrl.dragging = true;
        ctrl.moved = false;
        axisLocked = null;
        startX = e.clientX;
        startY = e.clientY;
        startOffset = ctrl.offset;
        container.classList.add('dragging');
      }, { passive: true });

      window.addEventListener('pointermove', (e) => {
        if (!ctrl.dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!axisLocked && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
          axisLocked = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
          if (axisLocked === 'y') {
            ctrl.dragging = false;
            container.classList.remove('dragging');
            return;
          }
        }
        if (axisLocked === 'x') {
          ctrl.moved = true;
          ctrl.offset = startOffset + dx;
          if (ctrl.loopWidth > 0) {
            while (ctrl.offset <= -ctrl.loopWidth * 2) ctrl.offset += ctrl.loopWidth;
            while (ctrl.offset >= 0) ctrl.offset -= ctrl.loopWidth;
          }
          ctrl.track.style.transform = `translate3d(${ctrl.offset.toFixed(1)}px, 0, 0)`;
        }
      }, { passive: true });

      const endDrag = () => {
        if (!ctrl.dragging) return;
        ctrl.dragging = false;
        container.classList.remove('dragging');
      };
      window.addEventListener('pointerup', endDrag, { passive: true });
      window.addEventListener('pointercancel', endDrag, { passive: true });

      container.addEventListener('click', (e) => {
        if (ctrl.moved) {
          e.preventDefault();
          e.stopPropagation();
          ctrl.moved = false;
        }
      }, true);
    }

    marqueeControllers.push(ctrl);
  }

  /* =========================================================================
     7. Populate Tech Stack Marquee Rows
     ========================================================================= */
  const ICON_CODE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m8 6-6 6 6 6M16 6l6 6-6 6"/></svg>`;
  const ICON_GRAPH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.3 11 16.7 7M7.3 13l9.4 4"/></svg>`;
  const ICON_BOLT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2 3 14h8l-1 8 11-12h-8l0-8z"/></svg>`;
  const ICON_DB = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>`;
  const ICON_CUBE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5z"/><path d="M3 7l9 5 9-5M12 22V12"/></svg>`;
  const ICON_SPARK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3c.6 5.5 3.5 8.4 9 9-5.5.6-8.4 3.5-9 9-.6-5.5-3.5-8.4-9-9 5.5-.6 8.4-3.5 9-9z"/></svg>`;

  const TECH_ROW_1 = [
    { label: 'Transformers', icon: '' }, { label: 'vLLM', icon: '' },
    { label: 'LangGraph', icon: ICON_GRAPH }, { label: 'LangChain', icon: '' },
    { label: 'PyTorch', icon: ICON_BOLT }, { label: 'Chroma', icon: '' },
    { label: 'Qdrant', icon: ICON_DB }, { label: 'RAG', icon: '' },
    { label: 'LoRA / PEFT', icon: ICON_SPARK }, { label: 'LLaMA-Factory', icon: '' },
    { label: 'Hugging Face', icon: '' }, { label: 'BPE Tokenizer', icon: ICON_CODE }
  ];

  const TECH_ROW_2 = [
    { label: 'Python', icon: ICON_CODE }, { label: 'FastAPI', icon: ICON_BOLT },
    { label: 'MongoDB', icon: ICON_DB }, { label: 'Docker', icon: ICON_CUBE },
    { label: 'Pydantic', icon: '' }, { label: 'AsyncIO', icon: '' },
    { label: 'Weights & Biases', icon: '' }, { label: 'TensorFlow', icon: '' },
    { label: 'scikit-learn', icon: '' }, { label: 'C++', icon: '' },
    { label: 'Linux', icon: '' }, { label: 'GitHub', icon: ICON_GRAPH }
  ];

  function populateTechRow(id, items) {
    const el = document.getElementById(id);
    if (!el) return;
    const html = items.map((item) => `<div class="tech-pill">${item.icon || ''}<span>${item.label}</span></div>`).join('');
    el.innerHTML = html + html + html;
  }

  populateTechRow('techRow1', TECH_ROW_1);
  populateTechRow('techRow2', TECH_ROW_2);

  document.querySelectorAll('.tech-row').forEach((row) => {
    registerGpuMarquee({
      container: row,
      track: row.querySelector('.tech-track'),
      dir: Number(row.dataset.dir) || -1,
      speed: Number(row.dataset.speed) || 0.55,
      draggable: false
    });
  });

  /* =========================================================================
     8. Populate Services & Projects (4 Alternating GPU Marquee Rows + "See all")
     ========================================================================= */
  const SERVICE_ROWS = [
    {
      num: '01',
      title: 'Generative AI & AI Agents',
      kicker: 'GENERATIVE AI & AGENTS',
      countLabel: '4 demos',
      dir: -1,
      speed: 0.58,
      cards: [
        {
          id: 'multi-agent-research',
          caption: 'AI research agent that writes cited reports',
          theme: 'theme-paper',
          visual: `
            <div class="mini-window mini-window-light">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>AI Research Pipeline · LangChain</span></div>
              <div class="mini-research-title">What should we<br>research?</div>
              <div style="font-size:9px;opacity:0.65;">Researcher → Writer → Evaluator</div>
            </div>`,
          category: '01 / Agentic AI',
          fullTitle: 'LangChain Multi-Agent Research System',
          summary: 'Autonomous multi-agent pipeline built with LangChain that researches topics, gathers structured evidence, compiles comprehensive reports, and evaluates output quality.',
          highlights: [
            'Modular agent architecture separating research, synthesis, and automated quality evaluation roles.',
            'Dedicated tool abstractions (src/tools), agent orchestration (src/agents), and pipeline execution (src/pipelines).',
            'Includes interactive application entrypoints (app.py & main.py) and Excalidraw architecture diagrams.'
          ],
          tags: ['Python', 'LangChain', 'Multi-Agent', 'Evaluation', 'Automation'],
          github: 'https://github.com/MostafaRabea1212/LangChain-Multi-Agent-Research-System'
        },
        {
          id: 'langgraph-suite',
          caption: 'Stateful LangGraph workflows with HITL & guardrails',
          theme: 'theme-obsidian',
          visual: `
            <div class="mini-window">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>LangGraph · 12+ Workflows</span></div>
              <div class="mini-nodes">
                <div class="mini-node">Plan</div>
                <div class="mini-node hot">HITL</div>
                <div class="mini-node">Reflect</div>
              </div>
              <div style="margin-top:6px;font-size:8.5px;opacity:0.6;">checkpoint=MemorySaver · Pydantic</div>
            </div>`,
          category: '01 / Agentic AI',
          fullTitle: 'Agentic AI & LangGraph Engineering Suite',
          summary: 'Structured 5-module Agentic AI suite progressing from Async Python & Pydantic validation to LangChain agents and 12+ stateful LangGraph workflows.',
          highlights: [
            'Implements Human-in-the-Loop (HITL), persistence, shared subgraphs, iterative reflection, and AI guardrails.',
            'Includes an end-to-end stateful Agentic Chatbot built with LangGraph.',
            'Grounded in production engineering fundamentals: AsyncIO concurrency and strict Pydantic validation.'
          ],
          tags: ['LangGraph', 'LangChain', 'Pydantic', 'AsyncIO', 'HITL', 'Guardrails'],
          github: 'https://github.com/MostafaRabea1212/AgenticAI'
        },
        {
          id: 'ai-defense-committee',
          caption: 'AI Defense Committee — multi-agent evaluation system',
          theme: 'theme-slate',
          visual: `
            <div class="mini-window">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>Flagship B.Sc. Capstone</span></div>
              <div style="display:flex;justify-content:space-between;margin:4px 0;font-size:9.5px;">
                <span>Critique Agent</span><span style="color:#eb4d6d;">ACTIVE</span>
              </div>
              <div class="mini-token-chips"><span class="hi">Rubric</span><span>Citations</span><span>Defense</span></div>
            </div>`,
          category: '01 / Flagship Graduation Project',
          fullTitle: 'AI Defense Committee (Graduation Project)',
          summary: 'B.Sc. Graduation Project at Minia National University — system architecture and multi-chapter technical design for an AI-assisted academic defense & evaluation committee.',
          highlights: [
            'End-to-end engineering documentation covering problem formulation, system architecture, and evaluation rubrics.',
            'Combines document intelligence and structured multi-perspective AI critique workflows.',
            'Capstone graduation project for B.Sc. in Artificial Intelligence (Expected 2027).'
          ],
          tags: ['Multi-Agent', 'System Architecture', 'Evaluation Rubrics', 'Documentation'],
          github: 'https://github.com/MostafaRabea1212/Graduation-project'
        },
        {
          id: 'pydantic-guardrails',
          caption: 'Typed agent tool routing & structured outputs',
          theme: 'theme-split',
          visual: `
            <div class="mini-split-grid">
              <div class="mini-window mini-window-light">
                <div class="mini-pill-bar"><span class="mini-dot-green"></span><span>Schema OK</span></div>
                <div style="font-weight:700;font-size:10px;">Tool Router</div>
              </div>
              <div class="mini-code">
                <div><span class="kw">class</span> <span class="fn">Step</span>(BaseModel):</div>
                <div>&nbsp;action: Literal["run"]</div>
                <div>&nbsp;verified: bool = True</div>
              </div>
            </div>`,
          category: '01 / Agentic AI',
          fullTitle: 'Typed Agentic Guardrails & AsyncIO Pipelines',
          summary: 'Production-hardened agent tooling built with Async Python, strict Pydantic contracts, and deterministic fallback handlers inside the AgenticAI suite.',
          highlights: [
            'Enforces typed structured outputs across every tool invocation and state transition.',
            'Combines AsyncIO concurrency with retry policies and guardrail validators.',
            'Clean modular design ready to scale from single-agent tools to nested LangGraph subgraphs.'
          ],
          tags: ['AsyncIO', 'Pydantic', 'Guardrails', 'LangGraph', 'Python'],
          github: 'https://github.com/MostafaRabea1212/AgenticAI'
        }
      ]
    },
    {
      num: '02',
      title: 'Production RAG & Vector Systems',
      kicker: 'PRODUCTION RAG',
      countLabel: '4 demos',
      dir: 1,
      speed: 0.52,
      cards: [
        {
          id: 'mini-rag-bilingual',
          caption: 'Chat with your documents — bilingual Arabic / English RAG',
          theme: 'theme-obsidian',
          visual: `
            <div class="mini-window">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>Mini-RAG · FastAPI + Qdrant</span></div>
              <div style="padding:6px;border-radius:6px;background:rgba(255,255,255,0.06);margin-bottom:5px;font-size:9px;">
                Query: Summarize Qdrant chunking...
              </div>
              <div style="font-size:8.5px;color:#eb4d6d;">Top-5 chunks · 295 ms</div>
            </div>`,
          category: '02 / RAG & LLM Serving',
          fullTitle: 'Mini RAG System (Bilingual FastAPI Backend)',
          summary: 'Production-oriented Retrieval-Augmented Generation backend with FastAPI — async PDF/TXT ingestion, Qdrant semantic search, MongoDB storage, and bilingual Arabic/English prompts.',
          highlights: [
            'Asynchronous document ingestion and chunking pipeline powered by Motor (MongoDB) and Qdrant vector indexing.',
            'Pluggable LLM provider factory supporting OpenAI, Groq, Cohere, and local inference backends.',
            'Containerized deployment stack with Docker and clean modular FastAPI routing.'
          ],
          tags: ['FastAPI', 'Qdrant', 'MongoDB', 'Docker', 'OpenAI / Groq / Cohere'],
          github: 'https://github.com/MostafaRabea1212/mini-rag'
        },
        {
          id: 'qdrant-vector-search',
          caption: 'Qdrant semantic indexing & hybrid vector retrieval',
          theme: 'theme-slate',
          visual: `
            <div class="mini-window">
              <div class="mini-pill-bar"><span class="mini-dot-green"></span><span>Qdrant · Cosine Score</span></div>
              <div style="display:flex;flex-direction:column;gap:4px;font-size:9px;">
                <div style="display:flex;justify-content:space-between;"><span>chunk_042.pdf</span><span style="color:#eb4d6d;">0.942</span></div>
                <div style="display:flex;justify-content:space-between;"><span>chunk_019.pdf</span><span>0.918</span></div>
                <div style="display:flex;justify-content:space-between;"><span>chunk_108.txt</span><span>0.887</span></div>
              </div>
            </div>`,
          category: '02 / RAG & LLM Serving',
          fullTitle: 'Qdrant Semantic Vector Search & Metadata Store',
          summary: 'High-precision vector indexing architecture combining Qdrant dense embeddings with asynchronous Motor/MongoDB document metadata tracking.',
          highlights: [
            'Clean separation between raw document chunks in MongoDB and dense vector indices in Qdrant.',
            'Configurable chunk size, overlap, and top-k similarity thresholds per project namespace.',
            'Dockerized multi-service deployment for reproducible local and cloud environments.'
          ],
          tags: ['Qdrant', 'MongoDB', 'Motor', 'Embeddings', 'Docker'],
          github: 'https://github.com/MostafaRabea1212/mini-rag'
        },
        {
          id: 'fastapi-async-ingest',
          caption: 'Async PDF/TXT ingestion endpoints with FastAPI',
          theme: 'theme-split',
          visual: `
            <div class="mini-split-grid">
              <div class="mini-window mini-window-light">
                <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>POST /ask</span></div>
                <div style="font-weight:700;font-size:10px;">200 OK</div>
              </div>
              <div class="mini-code">
                <div><span class="kw">@router.post</span>(<span class="fn">"/ask"</span>)</div>
                <div><span class="kw">async def</span> <span class="fn">ask</span>(q):</div>
                <div>&nbsp;<span class="kw">return await</span> rag(q)</div>
              </div>
            </div>`,
          category: '02 / RAG & LLM Serving',
          fullTitle: 'Async FastAPI Document Ingestion & Q&A API',
          summary: 'Clean modular REST backend engineered with FastAPI, Pydantic settings, and non-blocking async controllers for scalable document Q&A.',
          highlights: [
            'Streaming file upload validation, text extraction, and resilient error handling.',
            'Environment-driven dependency injection for vector DBs and generation providers.',
            'Clean OpenAPI documentation tested end-to-end via Postman collections.'
          ],
          tags: ['FastAPI', 'Uvicorn', 'AsyncIO', 'Pydantic', 'REST API'],
          github: 'https://github.com/MostafaRabea1212/mini-rag'
        },
        {
          id: 'llm-provider-factory',
          caption: 'Pluggable LLM factory — OpenAI, Groq & Cohere',
          theme: 'theme-mist',
          visual: `
            <div class="mini-window mini-window-light">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>LLMProviderFactory</span></div>
              <div class="mini-nodes">
                <div class="mini-node" style="background:#111;color:#fff;">OpenAI</div>
                <div class="mini-node" style="background:#eb4d6d;color:#fff;border-color:#eb4d6d;">Groq</div>
                <div class="mini-node" style="background:#111;color:#fff;">Cohere</div>
              </div>
            </div>`,
          category: '02 / RAG & LLM Serving',
          fullTitle: 'Provider-Agnostic LLM & Embeddings Factory',
          summary: 'Unified provider interface allowing zero-code hot-swapping between OpenAI, Groq, Cohere, and local inference endpoints for both generation and embeddings.',
          highlights: [
            'Abstracts prompt formatting, token limits, and client initialization behind a clean factory pattern.',
            'Supports bilingual Arabic and English system prompt templates with grounded citations.',
            'Eliminates vendor lock-in across development and production deployments.'
          ],
          tags: ['Factory Pattern', 'OpenAI', 'Groq', 'Cohere', 'Bilingual Prompts'],
          github: 'https://github.com/MostafaRabea1212/mini-rag'
        }
      ]
    },
    {
      num: '03',
      title: 'LLM Fine-Tuning & Serving',
      kicker: 'LLM FINE-TUNING',
      countLabel: '4 demos',
      dir: -1,
      speed: 0.54,
      cards: [
        {
          id: 'qwen-arabic-lora',
          caption: 'Qwen2.5-1.5B Arabic News fine-tuning with LoRA r=64',
          theme: 'theme-obsidian',
          visual: `
            <div class="mini-window">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>W&amp;B · Qwen2.5-1.5B · BF16</span></div>
              <svg viewBox="0 0 260 44" style="width:100%;height:38px;">
                <polyline fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1" points="0,38 260,38"/>
                <path d="M4,6 C48,14 95,28 150,33 C196,37 232,38 256,38" fill="none" stroke="#eb4d6d" stroke-width="2.4"/>
              </svg>
              <div style="font-size:8.5px;opacity:0.68;">LoRA r=64 · Cosine LR</div>
            </div>`,
          category: '03 / LLM Fine-Tuning & Serving',
          fullTitle: 'Arabic News LLM Fine-Tuning & vLLM Serving',
          summary: 'End-to-end fine-tuning of Qwen2.5-1.5B-Instruct with LoRA (rank 64) via LLaMA-Factory on ~2,700 synthetic Arabic SFT samples, tracked with W&B and served via vLLM.',
          highlights: [
            'Curated ~2,700 structured Arabic supervised fine-tuning (SFT) samples generated with GPT-OSS-120B.',
            'Trained in BF16 precision with cosine learning-rate scheduling and Weights & Biases experiment tracking.',
            'Served behind vLLM OpenAI-compatible high-throughput inference API.'
          ],
          tags: ['Qwen2.5', 'LoRA', 'LLaMA-Factory', 'vLLM', 'W&B', 'BF16'],
          github: 'https://github.com/MostafaRabea1212'
        },
        {
          id: 'arabic-sft-dataset',
          caption: '2,700+ synthetic Arabic SFT dataset curation',
          theme: 'theme-paper',
          visual: `
            <div class="mini-window mini-window-light">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>Arabic SFT · 2,700+ Samples</span></div>
              <div class="mini-research-title" style="font-size:14px;">Structured Instruction<br>Synthesis Pipeline</div>
            </div>`,
          category: '03 / LLM Fine-Tuning & Serving',
          fullTitle: 'Synthetic Arabic SFT Dataset Engineering',
          summary: 'Designed and validated a ~2,700-sample Arabic news supervised fine-tuning dataset formatted for structured extraction and summarization.',
          highlights: [
            'Distilled domain capabilities from GPT-OSS-120B into clean, schema-validated Arabic JSONL pairs.',
            'Filtered noisy examples and enforced consistent Arabic instruction formatting.',
            'Ready-to-train LLaMA-Factory dataset registry configuration.'
          ],
          tags: ['Arabic NLP', 'SFT', 'Dataset Curation', 'Distillation', 'JSONL'],
          github: 'https://github.com/MostafaRabea1212'
        },
        {
          id: 'vllm-inference',
          caption: 'vLLM high-throughput paged-attention serving',
          theme: 'theme-slate',
          visual: `
            <div class="mini-window">
              <div class="mini-pill-bar"><span class="mini-dot-green"></span><span>vLLM Server</span></div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:4px;">
                <div style="padding:5px;border-radius:6px;background:rgba(255,255,255,0.05);">
                  <div style="font-size:8px;opacity:0.6;">TTFT</div>
                  <div style="font-size:12px;font-weight:700;color:#eb4d6d;">142 ms</div>
                </div>
                <div style="padding:5px;border-radius:6px;background:rgba(255,255,255,0.05);">
                  <div style="font-size:8px;opacity:0.6;">DTYPE</div>
                  <div style="font-size:12px;font-weight:700;">BF16</div>
                </div>
              </div>
            </div>`,
          category: '03 / LLM Fine-Tuning & Serving',
          fullTitle: 'vLLM Production Inference & Adapter Merging',
          summary: 'Merged LoRA adapters cleanly with base Qwen2.5-1.5B weights and served behind a low-latency vLLM OpenAI-compatible API.',
          highlights: [
            'Leverages PagedAttention and continuous batching for high token throughput.',
            'Drop-in OpenAI SDK compatibility for seamless integration with LangChain and FastAPI apps.',
            'Benchmarked latency and Arabic output quality against base weights.'
          ],
          tags: ['vLLM', 'PagedAttention', 'BF16', 'Inference', 'OpenAI API'],
          github: 'https://github.com/MostafaRabea1212'
        },
        {
          id: 'wandb-tracking',
          caption: 'Weights & Biases training diagnostics & eval loops',
          theme: 'theme-obsidian',
          visual: `
            <div class="mini-window">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>LLaMA-Factory + W&amp;B</span></div>
              <div class="mini-token-chips"><span class="hi">cosine</span><span>r=64</span><span>bf16</span></div>
            </div>`,
          category: '03 / LLM Fine-Tuning & Serving',
          fullTitle: 'Experiment Tracking & Reproducible Fine-Tuning',
          summary: 'Structured fine-tuning workflow combining LLaMA-Factory configs with Weights & Biases loss curves, gradient norms, and evaluation checkpoints.',
          highlights: [
            'Tracks train/eval loss divergence, learning-rate warmup/cosine decay, and GPU memory utilization.',
            'Reproducible YAML training recipes for rapid adapter iteration.',
            'Evaluation-driven checkpoint selection prior to vLLM deployment.'
          ],
          tags: ['Weights & Biases', 'LLaMA-Factory', 'PEFT', 'MLOps'],
          github: 'https://github.com/MostafaRabea1212'
        }
      ]
    },
    {
      num: '04',
      title: 'First-Principles NLP & Deep Learning',
      kicker: 'NLP & DEEP LEARNING',
      countLabel: '4 demos',
      dir: 1,
      speed: 0.48,
      cards: [
        {
          id: 'bpe-from-scratch',
          caption: 'Byte Pair Encoding (BPE) tokenizer from scratch',
          theme: 'theme-obsidian',
          visual: `
            <div class="mini-window">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>BYTE_PAIR_ENCODING</span></div>
              <div class="mini-token-chips">
                <span>"trans"</span><span class="hi">"former"</span><span class="hi">"tok"</span><span>"en"</span>
              </div>
            </div>`,
          category: '04 / NLP & Deep Learning',
          fullTitle: 'Byte Pair Encoding (BPE) From Scratch',
          summary: 'Clean from-scratch Python implementation of the Byte Pair Encoding subword tokenization algorithm used in modern LLMs, benchmarked on toy and literary corpora.',
          highlights: [
            'Implements iterative pair frequency counting, merge table construction, encoding, and decoding from first principles.',
            'Validated against reference encoder.json and vocab.bpe vocabularies on real text datasets.',
            'Demonstrates deep understanding of LLM tokenization internals rather than black-box wrappers.'
          ],
          tags: ['Python', 'NLP', 'Tokenization', 'BPE', 'Jupyter'],
          github: 'https://github.com/MostafaRabea1212/BYTE_PAIR_ENCODING'
        },
        {
          id: 'prompt-engineering-suite',
          caption: 'LangChain prompt engineering & memory patterns',
          theme: 'theme-paper',
          visual: `
            <div class="mini-window mini-window-light">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>Prompt Engineering</span></div>
              <div class="mini-research-title" style="font-size:14px;">Few-Shot · Typed Outputs<br>Memory</div>
            </div>`,
          category: '04 / NLP & Deep Learning',
          fullTitle: 'Prompt Engineering Using LangChain',
          summary: 'Modular LangChain prompt engineering suite covering Few-Shot templates, Typed Outputs, Conversation Memory, and Local/API LLM wrappers.',
          highlights: [
            'Covers Buffer, Window, Summary, and persistent file-backed conversation memory.',
            'Side-by-side local vs. remote API generation wrappers and structured output parsing.',
            'Reusable templates tested across multiple reasoning and extraction tasks.'
          ],
          tags: ['LangChain', 'Few-Shot', 'Memory', 'Local LLMs', 'Structured Outputs'],
          github: 'https://github.com/MostafaRabea1212/Prompt-Engineering-using-LangChain'
        },
        {
          id: 'pytorch-fundamentals',
          caption: 'PyTorch neural networks & end-to-end training loops',
          theme: 'theme-slate',
          visual: `
            <div class="mini-window">
              <div class="mini-pill-bar"><span class="mini-dot-green"></span><span>PyTorch Autograd</span></div>
              <div class="mini-code" style="padding-left:0;">
                <div><span class="kw">for</span> x, y <span class="kw">in</span> loader:</div>
                <div>&nbsp;loss = <span class="fn">fn</span>(model(x), y)</div>
                <div>&nbsp;loss.<span class="fn">backward</span>()</div>
              </div>
            </div>`,
          category: '04 / NLP & Deep Learning',
          fullTitle: 'PyTorch Deep Learning Workflows',
          summary: 'End-to-end PyTorch deep learning fundamentals, custom nn.Module architectures, training/validation loops, classification models, and helper utilities.',
          highlights: [
            'Clean modular training and evaluation loops with metric logging and checkpointing.',
            'Covers tensors, autograd, custom datasets, regularization, and optimization strategies.',
            'Strong theoretical foundation backed by Andrew Ng’s Deep Learning Specialization.'
          ],
          tags: ['PyTorch', 'Deep Learning', 'Neural Networks', 'Python'],
          github: 'https://github.com/MostafaRabea1212/pytorch'
        },
        {
          id: 'huggingface-nlp',
          caption: 'Hugging Face Transformers & sequence modeling',
          theme: 'theme-mist',
          visual: `
            <div class="mini-window mini-window-light">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>Transformers · Attention</span></div>
              <div class="mini-nodes">
                <div class="mini-node" style="background:#111;color:#fff;">Embed</div>
                <div class="mini-node" style="background:#eb4d6d;color:#fff;border-color:#eb4d6d;">Attn</div>
                <div class="mini-node" style="background:#111;color:#fff;">FFN</div>
              </div>
            </div>`,
          category: '04 / NLP & Deep Learning',
          fullTitle: 'Transformers, Attention & Sequence Modeling',
          summary: 'Applied Transformer workflows leveraging Hugging Face, tokenization pipelines, and attention architectures for Arabic and English NLP tasks.',
          highlights: [
            'Deep grounding in attention mechanisms, positional encoding, and causal LM inference.',
            'Bridges academic theory with production-ready PyTorch and Hugging Face tooling.',
            'Forms the bedrock for custom LoRA fine-tuning and RAG embedding pipelines.'
          ],
          tags: ['Hugging Face', 'Transformers', 'Attention', 'NLP'],
          github: 'https://github.com/MostafaRabea1212/pytorch'
        }
      ]
    }
  ];

  const ALL_CARDS = {};
  const servicesRowsEl = document.getElementById('servicesRows');

  if (servicesRowsEl) {
    servicesRowsEl.innerHTML = SERVICE_ROWS.map((row, rowIdx) => {
      row.cards.forEach((c) => { ALL_CARDS[c.id] = c; });
      const cardsHtml = row.cards
        .map(
          (c) => `
          <button class="demo-card" type="button" data-card-id="${c.id}">
            <div class="demo-visual ${c.theme}">${c.visual}</div>
            <div class="demo-caption-grad"></div>
            <div class="demo-caption">${c.caption}</div>
          </button>`
        )
        .join('');

      const seeAllHtml = `
        <button class="see-all-card" type="button" data-category-idx="${rowIdx}">
          <span class="see-all-kicker mono">${row.kicker}</span>
          <span class="see-all-title">See all ${row.cards.length}<br>demos</span>
          <span class="see-all-cta">View all <span>→</span></span>
        </button>`;

      const fullSeq = cardsHtml + seeAllHtml;

      return `
        <div class="service-row-wrap reveal-up" data-delay="${rowIdx * 70}">
          <button class="row-badge" type="button" data-category-idx="${rowIdx}">
            <span class="row-badge-num">${row.num}</span>
            <span>${row.title}</span>
            <span class="row-badge-meta">· ${row.countLabel}</span>
            <span class="row-badge-arrow" aria-hidden="true">↗</span>
          </button>
          <div class="service-viewport" data-dir="${row.dir}" data-speed="${row.speed}">
            <div class="service-track">${fullSeq}${fullSeq}${fullSeq}</div>
          </div>
        </div>`;
    }).join('');

    servicesRowsEl.querySelectorAll('.service-viewport').forEach((vp) => {
      registerGpuMarquee({
        container: vp,
        track: vp.querySelector('.service-track'),
        dir: Number(vp.dataset.dir) || -1,
        speed: Number(vp.dataset.speed) || 0.55,
        draggable: true
      });
    });

    servicesRowsEl.querySelectorAll('[data-card-id]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.cardId));
    });
    servicesRowsEl.querySelectorAll('[data-category-idx]').forEach((btn) => {
      btn.addEventListener('click', () => openCategoryModal(Number(btn.dataset.categoryIdx)));
    });
  }

  /* =========================================================================
     9. Experience Timeline & Engineering Highlights
     ========================================================================= */
  const MILESTONES = [
    {
      idx: '01', date: '2023 → Now', title: 'Minia National University', now: true,
      role: 'B.Sc. in Artificial Intelligence — Faculty of Computers & AI',
      loc: 'Minia, Egypt', type: 'Degree · 2027', href: 'https://github.com/MostafaRabea1212'
    },
    {
      idx: '02', date: '2025 → Now', title: 'AI Defense Committee', now: true,
      role: 'Lead AI Architect — Multi-Agent Academic Defense Capstone',
      loc: 'LangGraph · RAG', type: 'Flagship', href: 'https://github.com/MostafaRabea1212/Graduation-project'
    },
    {
      idx: '03', date: '2025 → 2026', title: 'Arabic News LLM Fine-Tuning', now: false,
      role: 'Qwen2.5-1.5B LoRA (r=64) · 2,700+ SFT Samples · vLLM Serving',
      loc: 'LLaMA-Factory', type: 'LLM Serving', cardId: 'qwen-arabic-lora'
    },
    {
      idx: '04', date: '2025', title: 'Mini-RAG & Agentic AI Suite', now: false,
      role: 'Bilingual FastAPI/Qdrant Backend & 12+ Stateful LangGraph Workflows',
      loc: 'Open Source', type: 'Systems', href: 'https://github.com/MostafaRabea1212/mini-rag'
    },
    {
      idx: '05', date: '2024 → 2025', title: 'Deep Learning Specialization', now: false,
      role: 'DeepLearning.AI — Andrew Ng (Transformers, Attention & Sequence Models)',
      loc: 'DeepLearning.AI', type: 'Certified', href: 'https://github.com/MostafaRabea1212/pytorch'
    },
    {
      idx: '06', date: '2024', title: 'Machine Learning Specialization', now: false,
      role: 'DeepLearning.AI & Stanford Online — Supervised, Unsupervised & RL',
      loc: 'Stanford Online', type: 'Certified', href: 'https://github.com/MostafaRabea1212'
    }
  ];

  const expListEl = document.getElementById('expList');
  if (expListEl) {
    expListEl.innerHTML = MILESTONES.map((m) => `
      <article class="exp-row" ${m.cardId ? `data-card-id="${m.cardId}"` : `data-href="${m.href}"`} tabindex="0" role="button">
        <div class="exp-idx">${m.idx}</div>
        <div class="exp-date">${m.date}</div>
        <div class="exp-main">
          <div class="exp-head-line">
            <h3 class="exp-company">${m.title}</h3>
            ${m.now ? '<span class="now-pill">Now</span>' : ''}
          </div>
          <p class="exp-role">${m.role}</p>
        </div>
        <div class="exp-tags">
          <span class="exp-tag">${m.loc}</span>
          <span class="exp-tag">${m.type}</span>
        </div>
        <span class="exp-arrow-btn" aria-hidden="true">↗</span>
      </article>`).join('');

    expRowsCache = Array.from(expListEl.querySelectorAll('.exp-row'));
    expRowsCache.forEach((row) => {
      const activate = () => {
        if (row.dataset.cardId) openProjectModal(row.dataset.cardId);
        else if (row.dataset.href) window.open(row.dataset.href, '_blank', 'noopener,noreferrer');
      };
      row.addEventListener('click', activate);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
      });
    });
  }

  const HIGHLIGHTS = [
    {
      body: 'Built Byte Pair Encoding (BPE) subword tokenization completely from scratch in Python — implementing merge tables, encoding, and decoding validated against reference encoder.json and vocab.bpe files.',
      title: 'First-Principles NLP', meta: 'BYTE_PAIR_ENCODING · Python · Tokenization'
    },
    {
      body: 'Engineered a production-oriented bilingual Arabic/English RAG backend powered by async FastAPI, Qdrant semantic indexing, MongoDB Motor storage, Docker containers, and a pluggable OpenAI/Groq/Cohere factory.',
      title: 'Production Bilingual RAG', meta: 'mini-rag · FastAPI · Qdrant · MongoDB · Docker'
    },
    {
      body: 'Architected 12+ stateful LangGraph agentic workflows featuring Human-in-the-Loop checkpoints, persistent state, shared subgraphs, iterative critique loops, and strict Pydantic input/output guardrails.',
      title: 'Stateful Multi-Agent Systems', meta: 'AgenticAI · LangGraph · LangChain · Pydantic'
    },
    {
      body: 'Fine-tuned Qwen2.5-1.5B-Instruct on 2,700+ synthetic Arabic SFT samples with LoRA (rank 64) in BF16 precision using LLaMA-Factory and Weights & Biases, served via an OpenAI-compatible vLLM endpoint.',
      title: 'Arabic LLM Fine-Tuning & vLLM', meta: 'Qwen2.5-1.5B · LoRA r=64 · LLaMA-Factory · vLLM'
    }
  ];

  const highlightsWrap = document.getElementById('highlightsWrap');
  const highlightsTrack = document.getElementById('highlightsTrack');
  if (highlightsWrap && highlightsTrack) {
    const html = HIGHLIGHTS.map(
      (h) => `
      <article class="highlight-card">
        <p class="highlight-quote">${h.body}</p>
        <div>
          <div class="highlight-author">${h.title}</div>
          <div class="highlight-role">${h.meta}</div>
        </div>
      </article>`
    ).join('');
    highlightsTrack.innerHTML = html + html + html;
    registerGpuMarquee({
      container: highlightsWrap,
      track: highlightsTrack,
      dir: -1,
      speed: 0.44,
      draggable: true
    });
  }

  /* =========================================================================
     10. SINGLE UNIFIED 60FPS MASTER ANIMATION LOOP (Zero Reflows!)
     ========================================================================= */
  function masterLoop(t) {
    // 1. Hero Constellation & 3D Chrome Icons (only when Hero visible)
    renderHeroFrame(t);

    // 2. Continuous 180° 3D Portrait Flip (only updates DOM when moving!)
    if (slotGeom && isVis(heroBioWrapper)) {
      const nextFlip = reducedMotion ? flipTargetP : lerp(flipCurrentP < 0 ? flipTargetP : flipCurrentP, flipTargetP, 0.16);
      if (Math.abs(nextFlip - flipCurrentP) > 0.0004 || flipCurrentP < 0) {
        flipCurrentP = Math.abs(flipTargetP - nextFlip) < 0.0005 ? flipTargetP : nextFlip;
        applyPortraitFlip(flipCurrentP);
      }
    }

    // 3. Sticky Word-by-Word Quote Scrub (only updates DOM when Quote visible & moving!)
    if (quoteWords.length && isVis(quoteSection)) {
      const nextQ = reducedMotion ? quoteTargetP : lerp(quoteCurrentP < 0 ? quoteTargetP : quoteCurrentP, quoteTargetP, 0.18);
      if (Math.abs(nextQ - quoteCurrentP) > 0.0005 || quoteCurrentP < 0) {
        quoteCurrentP = Math.abs(quoteTargetP - nextQ) < 0.0005 ? quoteTargetP : nextQ;
        const cursor = quoteCurrentP * (quoteWords.length + 2.4);
        for (let i = 0; i < quoteWords.length; i++) {
          const local = clamp((cursor - i) / 2.2, 0, 1);
          quoteWords[i].style.opacity = (0.14 + local * 0.86).toFixed(2);
        }
      }
    }

    // 4. Experience Coral Progress Line (pure GPU scaleY — zero layout height reflow!)
    if (expProgressBar && isVis(expSection)) {
      const nextE = reducedMotion ? expTargetP : lerp(expCurrentP < 0 ? expTargetP : expCurrentP, expTargetP, 0.16);
      if (Math.abs(nextE - expCurrentP) > 0.0005 || expCurrentP < 0) {
        expCurrentP = Math.abs(expTargetP - nextE) < 0.0005 ? expTargetP : nextE;
        expProgressBar.style.transform = `scaleY(${expCurrentP.toFixed(4)})`;
      }
    }

    // 5. All GPU Marquees (ONLY those currently in/near viewport!)
    if (!reducedMotion) {
      for (const m of marqueeControllers) {
        if (!isVis(m.container) || m.dragging || m.loopWidth <= 0) continue;
        m.curSpeed = lerp(m.curSpeed, m.targetSpeed, 0.07);
        m.offset += m.dir * m.curSpeed;
        if (m.offset <= -m.loopWidth * 2) m.offset += m.loopWidth;
        if (m.offset >= -m.loopWidth * 0.2) m.offset -= m.loopWidth;
        m.track.style.transform = `translate3d(${m.offset.toFixed(1)}px, 0, 0)`;
      }
    }

    requestAnimationFrame(masterLoop);
  }

  let lastViewportWidth = window.innerWidth;
  function measureAll() {
    initCanvas();
    measurePortraitSlots();
    marqueeControllers.forEach((m) => m.measure());
    updateScrollTargets();
    if (slotGeom) {
      flipCurrentP = flipTargetP;
      applyPortraitFlip(flipCurrentP);
    }
  }

  window.addEventListener('scroll', updateScrollTargets, { passive: true });
  // Ignore mobile vertical URL-bar height shifts; re-measure cleanly on true width/orientation change!
  window.addEventListener('resize', () => {
    if (Math.abs(window.innerWidth - lastViewportWidth) > 2) {
      lastViewportWidth = window.innerWidth;
      measureAll();
    }
  });
  window.addEventListener('load', measureAll);

  measureAll();
  requestAnimationFrame(masterLoop);

  /* =========================================================================
     11. IntersectionObserver: Blur-to-Sharp, Upward Stagger & Rolling KPI Counters
     ========================================================================= */
  const revealTargets = Array.from(document.querySelectorAll('.reveal-blur, .reveal-up, .reveal-stagger, .reveal-watermark'));
  if ('IntersectionObserver' in window && !reducedMotion) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const delay = Number(e.target.dataset.delay || 0);
            setTimeout(() => e.target.classList.add('in-view'), delay);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealTargets.forEach((el) => obs.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('in-view'));
  }

  const kpiNums = Array.from(document.querySelectorAll('.kpi-num[data-target]'));
  function animateKpis() {
    kpiNums.forEach((el) => {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      const target = Number(el.dataset.target) || 0;
      const fmt = (n) => String(Math.round(n)).padStart(2, '0');
      if (reducedMotion) { el.textContent = fmt(target); return; }
      const start = performance.now();
      const dur = 900;
      function step(now) {
        const p = clamp((now - start) / dur, 0, 1);
        el.textContent = fmt((1 - Math.pow(1 - p, 3)) * target);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  const expKpis = document.getElementById('expKpis');
  if (expKpis && 'IntersectionObserver' in window) {
    const kpiObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { animateKpis(); kpiObs.disconnect(); }
    }, { threshold: 0.3 });
    kpiObs.observe(expKpis);
  } else {
    animateKpis();
  }

  /* =========================================================================
     12. Contact Form Glow, Project & Category Modals, Lab Simulator & Console
     ========================================================================= */
  const contactForm = document.getElementById('contactForm');
  if (contactForm && !isTouchDevice) {
    contactForm.addEventListener('mousemove', (e) => {
      const r = contactForm.getBoundingClientRect();
      contactForm.style.setProperty('--gx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      contactForm.style.setProperty('--gy', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    }, { passive: true });
  }

  const projectModal = document.getElementById('projectModal');
  const modalBodySlot = document.getElementById('modalBodySlot');

  function openProjectModal(id) {
    const p = ALL_CARDS[id];
    if (!p || !projectModal || !modalBodySlot) return;
    document.getElementById('modalKicker').textContent = p.category;
    document.getElementById('modalTitle').textContent = p.fullTitle;
    document.getElementById('modalSummary').textContent = p.summary;
    modalBodySlot.innerHTML = `
      <div class="modal-list-wrap">
        <h4>Architecture &amp; Engineering Highlights</h4>
        <ul>${p.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
      </div>
      <div class="modal-tags">${p.tags.map((t) => `<span>${t}</span>`).join('')}</div>
      <div class="modal-actions">
        <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="modal-primary-btn">
          <span>View Repository on GitHub</span>
          <span>↗</span>
        </a>
      </div>`;
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
  }

  function openCategoryModal(rowIdx) {
    const row = SERVICE_ROWS[rowIdx];
    if (!row || !projectModal || !modalBodySlot) return;
    document.getElementById('modalKicker').textContent = `${row.num} / ${row.kicker}`;
    document.getElementById('modalTitle').textContent = row.title;
    document.getElementById('modalSummary').textContent = `All ${row.cards.length} real engineering systems & demos in this pillar. Click any item to inspect its architecture and GitHub repository.`;
    modalBodySlot.innerHTML = `
      <div class="category-list">
        ${row.cards.map((c) => `
          <button type="button" class="category-item" data-open-card="${c.id}">
            <div><strong>${c.fullTitle}</strong><span>${c.caption}</span></div>
            <em>↗</em>
          </button>`).join('')}
      </div>`;
    modalBodySlot.querySelectorAll('[data-open-card]').forEach((b) => {
      b.addEventListener('click', () => openProjectModal(b.dataset.openCard));
    });
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
  }

  function closeProjectModal() {
    projectModal?.classList.remove('open');
    projectModal?.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('modalClose')?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (e) => { if (e.target === projectModal) closeProjectModal(); });

  const labModal = document.getElementById('labModal');
  const labTabs = document.querySelectorAll('.lab-tab');

  function switchLabTab(tabName) {
    labTabs.forEach((t) => t.classList.toggle('active', t.dataset.labTab === tabName));
    document.getElementById('paneSimulator')?.classList.toggle('active', tabName === 'simulator');
    document.getElementById('paneConsole')?.classList.toggle('active', tabName === 'console');
    if (tabName === 'simulator') runSim(currentSim);
    if (tabName === 'console') setTimeout(() => document.getElementById('consoleInput')?.focus(), 60);
  }

  function openLabModal(tab = 'simulator') {
    labModal?.classList.add('open');
    labModal?.setAttribute('aria-hidden', 'false');
    switchLabTab(tab);
  }

  function closeLabModal() {
    labModal?.classList.remove('open');
    labModal?.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('openSimulatorBtn')?.addEventListener('click', () => openLabModal('simulator'));
  document.getElementById('openConsoleBtn')?.addEventListener('click', () => openLabModal('console'));
  document.getElementById('labClose')?.addEventListener('click', closeLabModal);
  labModal?.addEventListener('click', (e) => { if (e.target === labModal) closeLabModal(); });
  labTabs.forEach((t) => t.addEventListener('click', () => switchLabTab(t.dataset.labTab)));

  const SIM_DATA = {
    rag: {
      latency: '295 ms', tokens: '412 tok',
      stages: [
        'FastAPI async endpoint accepted bilingual Arabic/English query.',
        'Tokenized and embedded query into dense semantic vectors.',
        'Retrieved top-5 document chunks from Qdrant + metadata from MongoDB.',
        'Validated context payload via Pydantic schema and selected prompt template.',
        'Generated grounded answer via modular LLM factory (OpenAI / Groq / Cohere).'
      ],
      final: 'Mini-RAG Trace Verified — Async PDF/TXT ingestion into MongoDB + Qdrant powering low-latency bilingual Arabic/English Q&A.'
    },
    agents: {
      latency: '810 ms', tokens: '1,080 tok',
      stages: [
        'Decomposed research topic into structured sub-questions.',
        'Encoded tool queries and constraints for multi-source search.',
        'Fetched evidence and cached structured findings across research tools.',
        'LangGraph stateful router coordinated Writer <-> Evaluator critique loop.',
        'Cleared quality guardrails and compiled final verified report.'
      ],
      final: 'Multi-Agent Trace Verified — Research, Writer, and Evaluator agents iterate under guardrails until verified.'
    },
    finetune: {
      latency: '142 ms', tokens: '256 tok',
      stages: [
        'Received Arabic news request on OpenAI-compatible vLLM endpoint.',
        'Encoded Arabic text with Qwen2.5 BPE subword tokenizer.',
        'Loaded merged Qwen2.5-1.5B-Instruct + LoRA (rank 64) weights.',
        'Executed paged-attention BF16 inference with low TTFT.',
        'Returned structured Arabic output benchmarked with W&B tracking.'
      ],
      final: 'Fine-Tuned Qwen2.5 Trace Verified — Trained on 2,700+ Arabic SFT samples via LLaMA-Factory (LoRA r=64, BF16) and served via vLLM.'
    }
  };

  let currentSim = 'rag';
  let simTimers = [];
  const simNodes = Array.from(document.querySelectorAll('.sim-node'));

  function runSim(key) {
    currentSim = key;
    simTimers.forEach(clearTimeout);
    simTimers = [];
    document.querySelectorAll('.sim-sc-btn').forEach((b) => b.classList.toggle('active', b.dataset.scenario === key));
    simNodes.forEach((n) => n.classList.remove('active', 'done'));
    const sc = SIM_DATA[key];
    if (!sc) return;
    document.getElementById('simStatus').textContent = 'STATUS: EXECUTING...';
    document.getElementById('simLatency').textContent = 'LATENCY: ...';
    document.getElementById('simTokens').textContent = 'TOKENS: ...';
    sc.stages.forEach((msg, idx) => {
      simTimers.push(setTimeout(() => {
        if (idx > 0) { simNodes[idx - 1]?.classList.remove('active'); simNodes[idx - 1]?.classList.add('done'); }
        simNodes[idx]?.classList.add('active');
        document.getElementById('simOutput').textContent = `[0${idx + 1}/05] ${msg}`;
      }, idx * 360));
    });
    simTimers.push(setTimeout(() => {
      simNodes[simNodes.length - 1]?.classList.remove('active');
      simNodes[simNodes.length - 1]?.classList.add('done');
      document.getElementById('simStatus').textContent = 'STATUS: VERIFIED';
      document.getElementById('simLatency').textContent = `LATENCY: ${sc.latency}`;
      document.getElementById('simTokens').textContent = `TOKENS: ${sc.tokens}`;
      document.getElementById('simOutput').textContent = sc.final;
    }, sc.stages.length * 360 + 180));
  }

  document.querySelectorAll('.sim-sc-btn').forEach((b) => b.addEventListener('click', () => runSim(b.dataset.scenario)));
  document.getElementById('simReplay')?.addEventListener('click', () => runSim(currentSim));

  const consoleOutput = document.getElementById('consoleOutput');
  const consoleInput = document.getElementById('consoleInput');
  const CMD_MAP = {
    help: ['Commands: whoami · projects · stack · education · contact · clear'],
    whoami: ['Mostafa Rabea Shabaan — AI & Agentic Systems Engineer (Minia, Egypt)', 'B.Sc. Artificial Intelligence @ Minia National University (Expected 2027)'],
    projects: [
      '01. LangChain-Multi-Agent-Research-System [LangChain · Multi-Agent]',
      '02. mini-rag [FastAPI · Qdrant · MongoDB · Docker]',
      '03. AgenticAI [LangGraph · HITL · Pydantic · AsyncIO]',
      '04. Graduation-project [AI Defense Committee]',
      '05. Arabic News Qwen2.5-1.5B [LoRA r=64 · LLaMA-Factory · vLLM]',
      '06. BYTE_PAIR_ENCODING [BPE Tokenizer From Scratch]',
      '07. Prompt-Engineering-using-LangChain & PyTorch Labs'
    ],
    stack: [
      'GenAI / Agents : LangChain, LangGraph, RAG, LoRA/PEFT, LLaMA-Factory, vLLM',
      'ML / NLP       : PyTorch, Hugging Face, BPE Tokenization, TensorFlow, scikit-learn',
      'Backend / Ops  : FastAPI, Pydantic, AsyncIO, Qdrant, Chroma, MongoDB, Docker, W&B'
    ],
    education: [
      '• B.Sc. Artificial Intelligence — Minia National University (2023–2027)',
      '• Deep Learning Specialization — DeepLearning.AI (Andrew Ng)',
      '• Machine Learning Specialization — DeepLearning.AI & Stanford Online'
    ],
    contact: ['Email: mostafa6m666@gmail.com', 'WhatsApp: +20 103 223 7270', 'GitHub: https://github.com/MostafaRabea1212']
  };

  function runConsoleCmd(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd || !consoleOutput) return;
    const esc = (s) => s.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    if (cmd === 'clear') { consoleOutput.innerHTML = '<div class="c-muted"># Cleared. Type "help" for commands.</div>'; return; }
    const line = document.createElement('div');
    line.innerHTML = `<span class="c-prompt">mostafa@ai:~$</span> ${esc(cmd)}`;
    consoleOutput.appendChild(line);
    (CMD_MAP[cmd] || [`Unknown command: '${cmd}'. Type 'help'.`]).forEach((txt) => {
      const r = document.createElement('div');
      r.className = 'c-res';
      r.textContent = txt;
      consoleOutput.appendChild(r);
    });
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
  }

  document.getElementById('consoleForm')?.addEventListener('submit', (e) => { e.preventDefault(); runConsoleCmd(consoleInput.value); consoleInput.value = ''; });
  document.querySelectorAll('.c-chip').forEach((c) => c.addEventListener('click', () => runConsoleCmd(c.dataset.cmd)));

  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
  }
  function copyText(text) {
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(() => showToast(`Copied: ${text}`), () => fallbackCopy(text));
    else fallbackCopy(text);
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast(`Copied: ${text}`); } catch (_) { showToast(text); }
    ta.remove();
  }
  document.querySelectorAll('[data-copy]').forEach((el) => el.addEventListener('click', () => copyText(el.getAttribute('data-copy'))));

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const project = document.getElementById('contactProject').value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject / Role Details:\n${project}`);
    window.location.href = `mailto:mostafa6m666@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening your email client to send message...');
    e.target.reset();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeProjectModal(); closeLabModal(); setNavOpen(false); }
  });
})();
