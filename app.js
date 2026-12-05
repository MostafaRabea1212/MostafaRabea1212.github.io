(() => {
  'use strict';

  /* =========================================================================
     1. Verified Project Catalog (100% GenAI / Agentic AI / RAG / NLP / DL)
     ========================================================================= */
  const PROJECTS = [
    {
      id: 'multi-agent',
      title: 'LangChain Multi-Agent Research System',
      emoji: '🤖',
      category: 'agentic',
      categoryLabel: 'Agentic AI',
      summary:
        'Autonomous multi-agent pipeline built with LangChain that researches topics, gathers structured evidence, compiles comprehensive reports, and evaluates output quality.',
      tags: ['Python', 'LangChain', 'Multi-Agent', 'Evaluation', 'Automation'],
      github: 'https://github.com/MostafaRabea1212/LangChain-Multi-Agent-Research-System',
      highlights: [
        'Modular agent architecture separating research, synthesis, and automated quality evaluation roles.',
        'Dedicated tool abstractions (src/tools), agent orchestration (src/agents), and pipeline execution (src/pipelines).',
        'Includes interactive application entrypoints (app.py & main.py) and Excalidraw architecture diagrams.'
      ]
    },
    {
      id: 'mini-rag',
      title: 'Mini RAG System',
      emoji: '📚',
      category: 'rag',
      categoryLabel: 'RAG & LLM Serving',
      summary:
        'Production-oriented Retrieval-Augmented Generation backend with FastAPI — async PDF/TXT ingestion, Qdrant semantic search, MongoDB storage, and bilingual Arabic/English prompts.',
      tags: ['FastAPI', 'Qdrant', 'MongoDB', 'Docker', 'OpenAI / Groq / Cohere'],
      github: 'https://github.com/MostafaRabea1212/mini-rag',
      highlights: [
        'Asynchronous document ingestion and chunking pipeline powered by Motor (MongoDB) and Qdrant vector indexing.',
        'Pluggable LLM provider factory supporting OpenAI, Groq, Cohere, and local inference backends.',
        'Containerized deployment stack with Docker and clean modular FastAPI routing.'
      ]
    },
    {
      id: 'agentic-ai',
      title: 'Agentic AI & LangGraph Engineering Suite',
      emoji: '🧠',
      category: 'agentic',
      categoryLabel: 'Agentic AI',
      summary:
        'Structured 5-module Agentic AI suite progressing from Async Python & Pydantic validation to LangChain agents and 12+ stateful LangGraph workflows.',
      tags: ['LangGraph', 'LangChain', 'Pydantic', 'AsyncIO', 'HITL', 'Guardrails'],
      github: 'https://github.com/MostafaRabea1212/AgenticAI',
      highlights: [
        'Implements Human-in-the-Loop (HITL), persistence, shared subgraphs, iterative reflection, and AI guardrails.',
        'Includes an end-to-end stateful Agentic Chatbot built with LangGraph.',
        'Grounded in production engineering fundamentals: AsyncIO concurrency and strict Pydantic validation.'
      ]
    },
    {
      id: 'graduation-project',
      title: 'AI Defense Committee (Graduation Project)',
      emoji: '🎓',
      category: 'agentic',
      categoryLabel: 'Flagship · Agentic AI',
      summary:
        'B.Sc. Graduation Project at Minia National University — system architecture and multi-chapter technical design for an AI-assisted academic defense & evaluation committee.',
      tags: ['AI Systems', 'Multi-Agent', 'System Architecture', 'Documentation'],
      github: 'https://github.com/MostafaRabea1212/Graduation-project',
      highlights: [
        'End-to-end engineering documentation covering problem formulation, system architecture, and evaluation rubrics.',
        'Combines document intelligence and structured multi-perspective AI critique workflows.',
        'Capstone graduation project for B.Sc. in Artificial Intelligence (Expected 2027).'
      ]
    },
    {
      id: 'arabic-llm-ft',
      title: 'Arabic News LLM Fine-Tuning & vLLM Serving',
      emoji: '🗞️',
      category: 'rag',
      categoryLabel: 'RAG & LLM Serving',
      summary:
        'End-to-end fine-tuning of Qwen2.5-1.5B-Instruct with LoRA (rank 64) via LLaMA-Factory on ~2,700 synthetic Arabic SFT samples, tracked with W&B and served via vLLM.',
      tags: ['Qwen2.5', 'LoRA', 'LLaMA-Factory', 'vLLM', 'W&B', 'BF16'],
      github: 'https://github.com/MostafaRabea1212',
      highlights: [
        'Curated ~2,700 structured Arabic supervised fine-tuning (SFT) samples generated with GPT-OSS-120B.',
        'Trained in BF16 precision with cosine learning-rate scheduling and Weights & Biases experiment tracking.',
        'Served behind vLLM OpenAI-compatible high-throughput inference API.'
      ]
    },
    {
      id: 'bpe',
      title: 'Byte Pair Encoding (BPE) From Scratch',
      emoji: '🔤',
      category: 'dl',
      categoryLabel: 'NLP & Deep Learning',
      summary:
        'Clean from-scratch Python implementation of the Byte Pair Encoding subword tokenization algorithm used in modern LLMs, benchmarked on toy and literary corpora.',
      tags: ['Python', 'NLP', 'Tokenization', 'BPE', 'Jupyter'],
      github: 'https://github.com/MostafaRabea1212/BYTE_PAIR_ENCODING',
      highlights: [
        'Implements iterative pair frequency counting, merge table construction, encoding, and decoding from first principles.',
        'Validated against reference encoder.json and vocab.bpe vocabularies on real text datasets.'
      ]
    },
    {
      id: 'prompt-pytorch',
      title: 'Prompt Engineering & PyTorch Labs',
      emoji: '💬',
      category: 'dl',
      categoryLabel: 'NLP & Deep Learning',
      summary:
        'Modular LangChain prompt engineering suite (Few-Shot, Typed Outputs, Conversation Memory, Local & API LLMs) paired with PyTorch neural network training workflows.',
      tags: ['LangChain', 'PyTorch', 'Few-Shot', 'Memory', 'Local LLMs'],
      github: 'https://github.com/MostafaRabea1212/Prompt-Engineering-using-LangChain',
      highlights: [
        'Covers Buffer, Window, Summary, and persistent file-backed conversation memory.',
        'Side-by-side local vs. remote API generation wrappers and structured output parsing.',
        'Companion PyTorch fundamentals & classification workflows in github.com/MostafaRabea1212/pytorch.'
      ]
    }
  ];

  /* =========================================================================
     2. Light-First Theme System
     ========================================================================= */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('mr-theme-v2');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  } else {
    root.setAttribute('data-theme', 'light');
  }

  function toggleTheme() {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('mr-theme-v2', next);
    showToast(`Switched to ${next} theme`);
  }

  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);

  /* =========================================================================
     3. Interactive Shonen Character (Real-Time Mouse Parallax, Eye Tracking & Energy Burst)
     ========================================================================= */
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const avatarWrap = document.getElementById('heroAvatarWrap');
  const charHead = document.getElementById('charHead');
  const charBody = document.getElementById('charBody');
  const pupilLeft = document.getElementById('pupilLeft');
  const pupilRight = document.getElementById('pupilRight');
  const speechBubble = document.getElementById('speechBubble');

  const GREETINGS = [
    'Powering up LangGraph Agents! ⚡',
    'Shipping Production RAG APIs! 🚀',
    'Fine-Tuning Arabic LLMs with LoRA! 🔥',
    'Building Agentic AI From First Principles! ✨',
    'Press Ctrl+K to jump anywhere! ⌘'
  ];
  let greetIdx = 0;

  // Smooth spring physics state for character tracking
  const target = { rx: 0, ry: 0, hx: 0, hy: 0, bx: 0, by: 0, ex: 0, ey: 0 };
  const current = { rx: 0, ry: 0, hx: 0, hy: 0, bx: 0, by: 0, ex: 0, ey: 0 };

  if (avatarWrap && !reducedMotion) {
    window.addEventListener('mousemove', (e) => {
      const rect = avatarWrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.42)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.42)));

      target.ry = nx * 13;       // 3D Y rotation
      target.rx = -ny * 10;      // 3D X rotation
      target.hx = nx * 7.5;      // Head horizontal shift
      target.hy = ny * 5.5;      // Head vertical shift
      target.bx = nx * 3.2;      // Body subtle parallax
      target.by = ny * 2.4;
      target.ex = nx * 4.4;      // Eye pupil horizontal track
      target.ey = ny * 3.8;      // Eye pupil vertical track
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      Object.keys(target).forEach((k) => { target[k] = 0; });
    });

    function animateCharacter() {
      const ease = 0.11;
      for (const k of Object.keys(current)) {
        current[k] += (target[k] - current[k]) * ease;
      }

      avatarWrap.style.transform =
        `perspective(900px) rotateX(${current.rx.toFixed(2)}deg) rotateY(${current.ry.toFixed(2)}deg)`;

      if (charHead) {
        charHead.setAttribute('transform', `translate(${current.hx.toFixed(2)}, ${current.hy.toFixed(2)})`);
      }
      if (charBody) {
        charBody.setAttribute('transform', `translate(${current.bx.toFixed(2)}, ${current.by.toFixed(2)})`);
      }
      if (pupilLeft) {
        pupilLeft.setAttribute('transform', `translate(${current.ex.toFixed(2)}, ${current.ey.toFixed(2)})`);
      }
      if (pupilRight) {
        pupilRight.setAttribute('transform', `translate(${current.ex.toFixed(2)}, ${current.ey.toFixed(2)})`);
      }

      requestAnimationFrame(animateCharacter);
    }
    requestAnimationFrame(animateCharacter);
  }

  function triggerCharacterPowerUp() {
    if (!avatarWrap) return;
    avatarWrap.classList.remove('charged');
    void avatarWrap.offsetWidth; // restart CSS burst animation
    avatarWrap.classList.add('charged');

    if (speechBubble) {
      speechBubble.textContent = GREETINGS[greetIdx % GREETINGS.length];
      greetIdx++;
      speechBubble.classList.add('pop');
      setTimeout(() => speechBubble.classList.remove('pop'), 380);
    }
  }

  avatarWrap?.addEventListener('click', triggerCharacterPowerUp);
  avatarWrap?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerCharacterPowerUp();
    }
  });

  /* =========================================================================
     4. Subtle Light-First Interactive Particle Canvas
     ========================================================================= */
  const canvas = document.getElementById('bgCanvas');
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dots = [];
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(48, Math.max(20, Math.floor((width * height) / 32000)));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 1.1
      }));
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });
    resize();

    function drawBg() {
      ctx.clearRect(0, 0, width, height);
      const isDark = root.getAttribute('data-theme') === 'dark';
      const dotColor = isDark ? 'rgba(16, 185, 129, 0.45)' : 'rgba(5, 150, 105, 0.36)';
      const lineRGB = isDark ? '56, 189, 248' : '37, 99, 235';
      const maxD = 140;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > width) d.vx *= -1;
        if (d.y < 0 || d.y > height) d.vy *= -1;

        const dxm = mouse.x - d.x;
        const dym = mouse.y - d.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 140 && dm > 1) {
          d.x -= (dxm / dm) * 0.35;
          d.y -= (dym / dm) * 0.35;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < dots.length; j++) {
          const o = dots[j];
          const dist = Math.hypot(d.x - o.x, d.y - o.y);
          if (dist < maxD) {
            const alpha = (1 - dist / maxD) * (isDark ? 0.16 : 0.12);
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(o.x, o.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawBg);
    }
    requestAnimationFrame(drawBg);
  }

  /* =========================================================================
     5. Toast & Clipboard
     ========================================================================= */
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
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`Copied: ${text}`),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(`Copied: ${text}`); } catch (_) { showToast(text); }
    ta.remove();
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy')));
  });

  /* =========================================================================
     6. Scroll Progress, Active Nav & Mobile Drawer
     ========================================================================= */
  const progressBar = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks.map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    const y = window.scrollY + 140;
    let activeId = '';
    for (const sec of sections) {
      if (sec.offsetTop <= y) activeId = `#${sec.id}`;
    }
    navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === activeId));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  function closeDrawer() {
    mobileDrawer?.classList.remove('open');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
    burgerBtn?.setAttribute('aria-expanded', 'false');
  }
  burgerBtn?.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    burgerBtn.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.mobile-link').forEach((a) => a.addEventListener('click', closeDrawer));

  /* =========================================================================
     7. Typewriter Kinetic Subtitles
     ========================================================================= */
  const typeTarget = document.getElementById('typewriter');
  const phrases = [
    'LangGraph Multi-Agent Workflows',
    'Production RAG Backends (FastAPI + Qdrant)',
    'Arabic LLM Fine-Tuning (LoRA + vLLM)',
    'BPE Tokenizers & Deep Learning Systems'
  ];
  let pIdx = 0;
  let cIdx = 0;
  let deleting = false;

  function tickTypewriter() {
    if (!typeTarget) return;
    const currentText = phrases[pIdx];
    if (!deleting) {
      cIdx++;
      typeTarget.textContent = currentText.slice(0, cIdx);
      if (cIdx === currentText.length) {
        deleting = true;
        setTimeout(tickTypewriter, 1800);
        return;
      }
      setTimeout(tickTypewriter, 44);
    } else {
      cIdx--;
      typeTarget.textContent = currentText.slice(0, cIdx);
      if (cIdx === 0) {
        deleting = false;
        pIdx = (pIdx + 1) % phrases.length;
        setTimeout(tickTypewriter, 300);
        return;
      }
      setTimeout(tickTypewriter, 24);
    }
  }
  tickTypewriter();

  /* =========================================================================
     8. Spotlight Cards & Magnetic Buttons
     ========================================================================= */
  function attachSpotlights() {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = '1';
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }
  attachSpotlights();

  if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.16;
        const y = (e.clientY - r.top - r.height / 2) * 0.16;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* =========================================================================
     9. Live Architecture Simulator
     ========================================================================= */
  const SCENARIOS = {
    rag: {
      latency: '295 ms',
      tokens: '412 tok',
      stages: [
        'FastAPI async endpoint accepted bilingual Arabic/English query.',
        'Tokenized and embedded query into dense semantic vectors.',
        'Retrieved top-5 document chunks from Qdrant + metadata from MongoDB.',
        'Validated context payload via Pydantic schema and selected prompt template.',
        'Generated grounded answer via modular LLM provider (OpenAI / Groq / Cohere).'
      ],
      final:
        '✅ Mini-RAG Trace Complete: Async PDF/TXT ingestion chunks documents into MongoDB + Qdrant for fast bilingual Arabic/English Q&A across pluggable LLM providers.'
    },
    agents: {
      latency: '810 ms',
      tokens: '1,080 tok',
      stages: [
        'Decomposed research topic into structured sub-questions.',
        'Encoded tool queries and constraints for multi-source search.',
        'Fetched evidence and cached structured findings across research tools.',
        'LangGraph stateful router coordinated Writer Agent ↔ Evaluator Agent critique loop.',
        'Cleared quality guardrails and compiled final verified report.'
      ],
      final:
        '✅ Multi-Agent Trace Complete: Specialized Research, Writer, and Evaluator agents collaborate iteratively so every section passes quality checks before delivery.'
    },
    finetune: {
      latency: '142 ms',
      tokens: '256 tok',
      stages: [
        'Received Arabic news request on OpenAI-compatible vLLM endpoint.',
        'Encoded Arabic text with Qwen2.5 BPE subword tokenizer.',
        'Loaded merged Qwen2.5-1.5B-Instruct + LoRA (rank 64) weights.',
        'Executed paged-attention BF16 inference with low TTFT.',
        'Returned structured Arabic output benchmarked with W&B tracking.'
      ],
      final:
        '✅ Fine-Tuned Qwen2.5 Trace Complete: Trained on ~2,700 Arabic SFT samples via LLaMA-Factory (LoRA r=64, BF16, cosine LR) and served via vLLM.'
    }
  };

  let currentScenario = 'rag';
  let pipelineTimers = [];
  const pipeNodes = Array.from(document.querySelectorAll('.pipe-node'));
  const pipeWires = Array.from(document.querySelectorAll('.pipe-wire'));
  const pipeStatus = document.getElementById('pipeStatus');
  const pipeLatency = document.getElementById('pipeLatency');
  const pipeTokens = document.getElementById('pipeTokens');
  const pipeOutput = document.getElementById('pipeOutput');

  function runPipeline(key) {
    currentScenario = key;
    pipelineTimers.forEach(clearTimeout);
    pipelineTimers = [];

    document.querySelectorAll('.scenario-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.scenario === key);
    });

    pipeNodes.forEach((n) => n.classList.remove('active', 'done'));
    pipeWires.forEach((w) => w.classList.remove('active'));

    const sc = SCENARIOS[key];
    if (!sc) return;

    if (pipeStatus) pipeStatus.textContent = 'STATUS: EXECUTING TRACE...';
    if (pipeLatency) pipeLatency.textContent = 'LATENCY: ...';
    if (pipeTokens) pipeTokens.textContent = 'TOKENS: ...';

    sc.stages.forEach((txt, idx) => {
      const t = setTimeout(() => {
        if (idx > 0) {
          pipeNodes[idx - 1]?.classList.remove('active');
          pipeNodes[idx - 1]?.classList.add('done');
        }
        pipeNodes[idx]?.classList.add('active');
        if (idx > 0) pipeWires[idx - 1]?.classList.add('active');
        if (pipeOutput) pipeOutput.textContent = `[Stage 0${idx + 1}/05] ${txt}`;
      }, idx * 450);
      pipelineTimers.push(t);
    });

    const endT = setTimeout(() => {
      pipeNodes[pipeNodes.length - 1]?.classList.remove('active');
      pipeNodes[pipeNodes.length - 1]?.classList.add('done');
      if (pipeStatus) pipeStatus.textContent = 'STATUS: VERIFIED ✓';
      if (pipeLatency) pipeLatency.textContent = `LATENCY: ${sc.latency}`;
      if (pipeTokens) pipeTokens.textContent = `TOKENS: ${sc.tokens}`;
      if (pipeOutput) pipeOutput.textContent = sc.final;
    }, sc.stages.length * 450 + 240);
    pipelineTimers.push(endT);
  }

  document.querySelectorAll('.scenario-btn').forEach((btn) => {
    btn.addEventListener('click', () => runPipeline(btn.dataset.scenario));
  });
  document.getElementById('replayPipeline')?.addEventListener('click', () => runPipeline(currentScenario));
  runPipeline('rag');

  /* =========================================================================
     10. Projects Rendering, Filter Tabs, Subtle 3D Tilt & Modal
     ========================================================================= */
  const projectsGrid = document.getElementById('projectsGrid');

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    projectsGrid.innerHTML = list
      .map(
        (p) => `
      <article class="card project-card spotlight-card" data-project-id="${p.id}">
        <div class="project-top">
          <div class="project-emoji" aria-hidden="true">${p.emoji}</div>
          <span class="project-cat mono">${p.categoryLabel}</span>
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.summary)}</p>
        <div class="project-tags mono">
          ${p.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="project-actions">
          <button class="proj-btn" type="button" data-open-modal="${p.id}">Architecture</button>
          <a class="proj-btn proj-btn-ghost" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </article>`
      )
      .join('');

    attachSpotlights();
    attachCardTilt();
    projectsGrid.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.openModal));
    });
  }

  function attachCardTilt() {
    if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
    document.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });

  renderProjects('all');

  const projectModal = document.getElementById('projectModal');
  function openProjectModal(id) {
    const p = PROJECTS.find((item) => item.id === id);
    if (!p || !projectModal) return;
    document.getElementById('modalCategory').textContent = `// ${p.categoryLabel.toUpperCase()}`;
    document.getElementById('modalTitle').textContent = `${p.emoji} ${p.title}`;
    document.getElementById('modalDesc').textContent = p.summary;
    document.getElementById('modalHighlights').innerHTML = p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('');
    document.getElementById('modalTags').innerHTML = p.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('');
    document.getElementById('modalLink').href = p.github;
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
  }
  function closeProjectModal() {
    projectModal?.classList.remove('open');
    projectModal?.setAttribute('aria-hidden', 'true');
  }
  document.getElementById('modalClose')?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (e) => { if (e.target === projectModal) closeProjectModal(); });

  /* =========================================================================
     11. Interactive Developer Shell
     ========================================================================= */
  const termOutput = document.getElementById('terminalOutput');
  const termForm = document.getElementById('terminalForm');
  const termInput = document.getElementById('terminalInput');

  const COMMANDS = {
    help: [
      'Available commands:',
      '  whoami      — Engineer summary & focus areas',
      '  projects    — Open-source AI repositories',
      '  stack       — Generative AI, NLP & Backend technologies',
      '  rag-demo    — Jump to live Architecture Simulator',
      '  education   — Degree & DeepLearning.AI certifications',
      '  contact     — Email, WhatsApp & GitHub',
      '  theme       — Switch light / dark mode',
      '  clear       — Clear console'
    ],
    whoami: [
      'Mostafa Rabea Shabaan — AI & Agentic Systems Engineer (Egypt)',
      'B.Sc. Artificial Intelligence @ Minia National University (Expected 2027)',
      'Specializing in Multi-Agent Systems, Production RAG, LLM Fine-Tuning & NLP.'
    ],
    projects: [
      '1. LangChain-Multi-Agent-Research-System  [Python · LangChain]',
      '2. mini-rag                               [FastAPI · Qdrant · MongoDB · Docker]',
      '3. AgenticAI                              [LangGraph · HITL · Pydantic · AsyncIO]',
      '4. Graduation-project                     [AI Defense Committee]',
      '5. Arabic News Qwen2.5-1.5B Fine-Tuning   [LoRA r=64 · LLaMA-Factory · vLLM]',
      '6. BYTE_PAIR_ENCODING                     [BPE Subword Tokenizer from scratch]',
      '7. Prompt-Engineering-using-LangChain     [Memory · Few-Shot · Local/API LLMs]'
    ],
    stack: [
      'GenAI / Agents : LangChain, LangGraph, RAG, LoRA/PEFT, LLaMA-Factory, vLLM',
      'ML / NLP       : PyTorch, Hugging Face, BPE Tokenization, TensorFlow, scikit-learn',
      'Backend / Ops  : FastAPI, Pydantic, AsyncIO, Qdrant, Chroma, MongoDB, Docker, W&B'
    ],
    education: [
      '• B.Sc. Artificial Intelligence — Minia National University (2023–2027)',
      '• Deep Learning Specialization — DeepLearning.AI (Andrew Ng)',
      '• Machine Learning Specialization — DeepLearning.AI (Andrew Ng)'
    ],
    contact: [
      'Email    : mostafa6m666@gmail.com',
      'WhatsApp : +20 103 223 7270',
      'GitHub   : https://github.com/MostafaRabea1212'
    ]
  };

  function appendLine(html, cls = 'term-out') {
    if (!termOutput) return;
    const div = document.createElement('div');
    div.className = `term-line ${cls}`;
    div.innerHTML = html;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    appendLine(`<span class="term-prompt">mostafa@ai:~$</span> <span class="term-cmd">${escapeHtml(cmd)}</span>`, '');

    if (cmd === 'clear') {
      termOutput.innerHTML = '<div class="term-line term-muted"># Console cleared. Type \'help\' for commands.</div>';
      return;
    }
    if (cmd === 'theme') {
      toggleTheme();
      appendLine('Visual theme toggled.', 'term-out term-accent');
      return;
    }
    if (cmd === 'rag-demo') {
      appendLine('Scrolling to Live Agentic RAG Simulator...', 'term-out term-accent');
      document.getElementById('pipeline')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => runPipeline(currentScenario), 420);
      return;
    }

    const lines = COMMANDS[cmd];
    if (lines) lines.forEach((l) => appendLine(escapeHtml(l)));
    else appendLine(`Command not found: '${escapeHtml(cmd)}'. Type 'help' to list commands.`);
  }

  termForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    runCommand(termInput.value);
    termInput.value = '';
  });
  document.querySelectorAll('.term-chip').forEach((chip) => {
    chip.addEventListener('click', () => runCommand(chip.dataset.cmd));
  });
  document.getElementById('termClearBtn')?.addEventListener('click', () => runCommand('clear'));

  /* =========================================================================
     12. Scroll Reveal & Metric Counters (With Safe Fallback)
     ========================================================================= */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const counters = Array.from(document.querySelectorAll('[data-count]'));

  function animateCounter(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const targetVal = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || '';
    if (reducedMotion) {
      el.textContent = `${targetVal.toLocaleString()}${suffix}`;
      return;
    }
    const duration = 1000;
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(eased * targetVal).toLocaleString()}${suffix}`;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  if ('IntersectionObserver' in window && !reducedMotion) {
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), Number(entry.target.dataset.delay || 0));
            revObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revObs.observe(el));

    const cntObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            cntObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    counters.forEach((c) => cntObs.observe(c));

    setTimeout(() => {
      revealEls.forEach((el) => el.classList.add('visible'));
      counters.forEach((c) => animateCounter(c));
    }, 2200);
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
    counters.forEach((c) => animateCounter(c));
  }

  /* =========================================================================
     13. Command Palette (Ctrl + K)
     ========================================================================= */
  const cmdModal = document.getElementById('cmdModal');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');

  const PALETTE_ACTIONS = [
    { label: 'Jump to About & Craft', hint: '#about', run: () => jumpTo('#about') },
    { label: 'Jump to Architecture Simulator', hint: '#pipeline', run: () => jumpTo('#pipeline') },
    { label: 'Jump to Projects', hint: '#projects', run: () => jumpTo('#projects') },
    { label: 'Jump to Technical Stack', hint: '#skills', run: () => jumpTo('#skills') },
    { label: 'Jump to Interactive Console', hint: '#terminal', run: () => jumpTo('#terminal') },
    { label: 'Jump to Education', hint: '#education', run: () => jumpTo('#education') },
    { label: 'Jump to Contact', hint: '#contact', run: () => jumpTo('#contact') },
    { label: 'Power Up Hero Character ⚡', hint: 'Animation', run: () => { jumpTo('#top'); setTimeout(triggerCharacterPowerUp, 350); } },
    { label: 'Toggle Light / Dark Mode', hint: 'Theme', run: toggleTheme },
    { label: 'Copy Email (mostafa6m666@gmail.com)', hint: 'Clipboard', run: () => copyText('mostafa6m666@gmail.com') },
    { label: 'Open GitHub Profile (@MostafaRabea1212)', hint: 'External', run: () => window.open('https://github.com/MostafaRabea1212', '_blank', 'noopener') },
    { label: 'Open Mini-RAG Repository', hint: 'GitHub', run: () => window.open('https://github.com/MostafaRabea1212/mini-rag', '_blank', 'noopener') },
    { label: 'Open Multi-Agent Research Repo', hint: 'GitHub', run: () => window.open('https://github.com/MostafaRabea1212/LangChain-Multi-Agent-Research-System', '_blank', 'noopener') },
    { label: 'Open AgenticAI / LangGraph Repo', hint: 'GitHub', run: () => window.open('https://github.com/MostafaRabea1212/AgenticAI', '_blank', 'noopener') }
  ];

  function jumpTo(sel) {
    document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' });
  }

  function renderCmdList(query = '') {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    const filtered = PALETTE_ACTIONS.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
    cmdList.innerHTML = filtered.length
      ? filtered
          .map(
            (a, idx) =>
              `<button class="cmd-item" type="button" data-cmd-idx="${idx}"><span>${escapeHtml(a.label)}</span><small>${escapeHtml(a.hint)}</small></button>`
          )
          .join('')
      : '<div class="cmd-item"><span class="term-muted">No matching commands</span></div>';

    cmdList.querySelectorAll('[data-cmd-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = filtered[Number(btn.dataset.cmdIdx)];
        closeCmdModal();
        action?.run();
      });
    });
  }

  function openCmdModal() {
    if (!cmdModal) return;
    cmdModal.classList.add('open');
    cmdModal.setAttribute('aria-hidden', 'false');
    cmdInput.value = '';
    renderCmdList('');
    setTimeout(() => cmdInput.focus(), 40);
  }
  function closeCmdModal() {
    cmdModal?.classList.remove('open');
    cmdModal?.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('cmdTrigger')?.addEventListener('click', openCmdModal);
  cmdInput?.addEventListener('input', () => renderCmdList(cmdInput.value));
  cmdModal?.addEventListener('click', (e) => { if (e.target === cmdModal) closeCmdModal(); });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal?.classList.contains('open')) closeCmdModal();
      else openCmdModal();
    } else if (e.key === 'Escape') {
      closeCmdModal();
      closeProjectModal();
      closeDrawer();
    }
  });
})();
