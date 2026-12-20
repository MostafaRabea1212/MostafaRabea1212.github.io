(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  document.querySelectorAll('.fnav-pill').forEach((link) => {
    link.addEventListener('click', () => setNavOpen(false));
  });

  document.addEventListener('click', (e) => {
    if (floatingNav?.classList.contains('open') && !floatingNav.contains(e.target)) {
      setNavOpen(false);
    }
  });

  /* =========================================================================
     2. Interactive Hero Constellation Canvas (Dark Nodes + Coral Target Rings)
     ========================================================================= */
  const canvas = document.getElementById('constellationCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W = 0;
    let H = 0;
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };

    function initCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width;
      H = rect.height;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(26, Math.max(14, Math.floor((W * H) / 48000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: i % 5 === 0 ? 3.2 : 2.6,
        coral: i % 5 === 0,
        ringed: i % 5 === 0 && i % 10 === 0,
        phase: Math.random() * Math.PI * 2
      }));
    }

    window.addEventListener('resize', initCanvas);
    canvas.parentElement.addEventListener('mousemove', (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }, { passive: true });
    canvas.parentElement.addEventListener('mouseleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    initCanvas();

    function drawConstellation(t) {
      ctx.clearRect(0, 0, W, H);
      const maxDist = 175;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 12 || n.x > W - 12) n.vx *= -1;
          if (n.y < 12 || n.y > H - 12) n.vy *= -1;

          const dxm = mouse.x - n.x;
          const dym = mouse.y - n.y;
          const dm = Math.hypot(dxm, dym);
          if (dm < 130 && dm > 1) {
            n.x -= (dxm / dm) * 0.35;
            n.y -= (dym / dm) * 0.35;
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const o = nodes[j];
          const d = Math.hypot(n.x - o.x, n.y - o.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(o.x, o.y);
            ctx.strokeStyle = `rgba(17, 17, 17, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        if (n.ringed) {
          const pulse = 8 + Math.sin(t * 0.0022 + n.phase) * 2.5;
          ctx.beginPath();
          ctx.arc(n.x, n.y, pulse, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(235, 77, 109, 0.28)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.coral ? '#eb4d6d' : 'rgba(17, 17, 17, 0.58)';
        ctx.fill();
      }

      if (!reducedMotion) requestAnimationFrame(drawConstellation);
    }
    requestAnimationFrame(drawConstellation);
  }

  /* =========================================================================
     3. Scroll Choreography:
        - Bio Portrait subtle 3D tilt modulation
        - Blur-to-sharp display headings
        - Word-by-word Quote opacity scrub
        - Experience Left Coral Progress Bar
     ========================================================================= */
  const quoteEl = document.getElementById('quoteText');
  let quoteWords = [];
  if (quoteEl) {
    const raw = (quoteEl.dataset.text || quoteEl.textContent || '').trim();
    quoteEl.innerHTML = raw
      .split(/\s+/)
      .map((w) => `<span class="quote-word">${w}</span>`)
      .join(' ');
    quoteWords = Array.from(quoteEl.querySelectorAll('.quote-word'));
  }

  const quoteSection = document.getElementById('quote-section');
  const bioPortrait = document.getElementById('bioPortraitStage');
  const bioSection = document.getElementById('bio-section');
  const expTimeline = document.getElementById('expTimeline');
  const expProgressBar = document.getElementById('expProgressBar');

  function updateScrollEffects() {
    const vh = window.innerHeight;

    // 1. Word-by-word scroll-scrubbed quote reveal
    if (quoteSection && quoteWords.length) {
      const rect = quoteSection.getBoundingClientRect();
      const total = Math.max(1, rect.height - vh * 0.55);
      const progress = Math.min(1, Math.max(0, (vh * 0.35 - rect.top) / total));
      const litCount = Math.floor(progress * (quoteWords.length + 1));
      quoteWords.forEach((word, idx) => {
        word.classList.toggle('lit', idx < litCount);
      });
    }

    // 2. Bio portrait gentle 3D tilt choreography on desktop
    if (bioPortrait && bioSection && !reducedMotion && window.innerWidth > 1024) {
      const r = bioSection.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const rotY = -18 + p * 12; // -18deg -> -6deg smoothly as you scroll through Bio
      const skewY = -3 + p * 2;
      bioPortrait.style.transform = `rotateY(${rotY.toFixed(2)}deg) rotateX(1.5deg) skewY(${skewY.toFixed(2)}deg)`;
    }

    // 3. Experience vertical coral progress bar
    if (expTimeline && expProgressBar) {
      const r = expTimeline.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (vh * 0.68 - r.top) / Math.max(1, r.height)));
      expProgressBar.style.height = `${(progress * 100).toFixed(1)}%`;
    }
  }

  window.addEventListener('scroll', updateScrollEffects, { passive: true });
  window.addEventListener('resize', updateScrollEffects);
  updateScrollEffects();

  // Blur-to-sharp reveal observer
  const blurEls = Array.from(document.querySelectorAll('.reveal-blur, #bioHey'));
  if ('IntersectionObserver' in window && !reducedMotion) {
    blurEls.forEach((el) => el.classList.add('reveal-blur'));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in-view');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.18 }
    );
    blurEls.forEach((el) => obs.observe(el));
    setTimeout(() => blurEls.forEach((el) => el.classList.add('in-view')), 2200);
  } else {
    blurEls.forEach((el) => el.classList.add('in-view'));
  }

  /* =========================================================================
     4. Two-Row Tech Stack Pill Marquee (100% Clean Inline SVG + Crisp Labels)
     ========================================================================= */
  const ICON_CODE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m8 6-6 6 6 6M16 6l6 6-6 6"/></svg>`;
  const ICON_GRAPH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.3 11 16.7 7M7.3 13l9.4 4"/></svg>`;
  const ICON_BOLT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2 3 14h8l-1 8 11-12h-8l0-8z"/></svg>`;
  const ICON_DB = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>`;
  const ICON_CUBE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5z"/><path d="M3 7l9 5 9-5M12 22V12"/></svg>`;
  const ICON_SPARK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3c.6 5.5 3.5 8.4 9 9-5.5.6-8.4 3.5-9 9-.6-5.5-3.5-8.4-9-9 5.5-.6 8.4-3.5 9-9z"/></svg>`;

  const TECH_ROW_1 = [
    { label: 'Transformers', icon: '' },
    { label: 'vLLM', icon: '' },
    { label: 'LangGraph', icon: ICON_GRAPH },
    { label: 'LangChain', icon: '' },
    { label: 'PyTorch', icon: ICON_BOLT },
    { label: 'Chroma', icon: '' },
    { label: 'Qdrant', icon: ICON_DB },
    { label: 'RAG', icon: '' },
    { label: 'LoRA / PEFT', icon: ICON_SPARK },
    { label: 'LLaMA-Factory', icon: '' },
    { label: 'Hugging Face', icon: '' },
    { label: 'BPE Tokenizer', icon: ICON_CODE }
  ];

  const TECH_ROW_2 = [
    { label: 'Python', icon: ICON_CODE },
    { label: 'FastAPI', icon: ICON_BOLT },
    { label: 'MongoDB', icon: ICON_DB },
    { label: 'Docker', icon: ICON_CUBE },
    { label: 'Pydantic', icon: '' },
    { label: 'AsyncIO', icon: '' },
    { label: 'Weights & Biases', icon: '' },
    { label: 'TensorFlow', icon: '' },
    { label: 'scikit-learn', icon: '' },
    { label: 'C++', icon: '' },
    { label: 'Linux', icon: '' },
    { label: 'GitHub', icon: ICON_GRAPH }
  ];

  function populateTechRow(id, items) {
    const el = document.getElementById(id);
    if (!el) return;
    const html = items
      .map((item) => `<div class="tech-pill">${item.icon || ''}<span>${item.label}</span></div>`)
      .join('');
    el.innerHTML = html + html;
  }

  populateTechRow('techRow1', TECH_ROW_1);
  populateTechRow('techRow2', TECH_ROW_2);

  /* =========================================================================
     5. Services & Projects — 4 Horizontal Interactive Marquee Rows
        (100% Verified GenAI / Agentic / RAG / Fine-Tuning / NLP Projects — ZERO CV)
     ========================================================================= */
  const SERVICE_ROWS = [
    {
      num: '01',
      title: 'Generative AI & AI Agents',
      countLabel: '4 systems',
      speed: 0.42,
      cards: [
        {
          id: 'multi-agent-research',
          caption: 'AI research agent that writes cited reports',
          theme: 'theme-paper',
          visual: `
            <div class="mini-window mini-window-light">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>AI Research Pipeline · LangChain</span></div>
              <div class="mini-research-title">What should we<br>research?</div>
              <div style="font-size:9.5px;opacity:0.65;">Researcher → Writer → Quality Evaluator</div>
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
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>LangGraph StateGraph · 12+ Workflows</span></div>
              <div class="mini-nodes">
                <div class="mini-node">Plan</div>
                <div class="mini-node hot">HITL Gate</div>
                <div class="mini-node">Reflect</div>
              </div>
              <div style="margin-top:8px;font-size:9px;opacity:0.6;">checkpoint=MemorySaver · strict Pydantic schemas</div>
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
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>Flagship B.Sc. Graduation System</span></div>
              <div style="display:flex;justify-content:space-between;margin:6px 0;font-size:10px;">
                <span>Adversarial Critique Agent</span><span style="color:#eb4d6d;">ACTIVE</span>
              </div>
              <div class="mini-token-chips"><span class="hi">Rubric Score</span><span>Citation Check</span><span>Defense Q&amp;A</span></div>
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
                <div style="font-weight:700;font-size:11px;">Tool Router</div>
                <div style="font-size:9px;opacity:0.65;margin-top:4px;">Zero untyped LLM calls</div>
              </div>
              <div class="mini-code">
                <div><span class="kw">class</span> <span class="fn">AgentStep</span>(BaseModel):</div>
                <div>&nbsp;&nbsp;action: Literal["search"]</div>
                <div>&nbsp;&nbsp;confidence: float</div>
                <div>&nbsp;&nbsp;verified: bool = True</div>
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
      countLabel: '4 systems',
      speed: 0.36,
      cards: [
        {
          id: 'mini-rag-bilingual',
          caption: 'Chat with your documents — bilingual Arabic / English RAG',
          theme: 'theme-obsidian',
          visual: `
            <div class="mini-window">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>Mini-RAG · FastAPI + Qdrant</span></div>
              <div style="padding:8px;border-radius:6px;background:rgba(255,255,255,0.06);margin-bottom:6px;font-size:10px;">
                Query: Summarize Qdrant chunking strategy...
              </div>
              <div style="font-size:9px;color:#eb4d6d;">Top-5 semantic chunks retrieved · 295 ms</div>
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
              <div class="mini-pill-bar"><span class="mini-dot-green"></span><span>Qdrant Collection · Cosine</span></div>
              <div style="display:flex;flex-direction:column;gap:5px;font-size:9.5px;">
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
                <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>POST /ingest</span></div>
                <div style="font-weight:700;font-size:11px;">200 OK</div>
                <div style="font-size:9px;opacity:0.65;margin-top:3px;">Async chunk + embed</div>
              </div>
              <div class="mini-code">
                <div><span class="kw">@router.post</span>(<span class="fn">"/ask"</span>)</div>
                <div><span class="kw">async def</span> <span class="fn">answer</span>(q):</div>
                <div>&nbsp;&nbsp;ctx = <span class="kw">await</span> qdrant.search(q)</div>
                <div>&nbsp;&nbsp;<span class="kw">return await</span> llm.gen(ctx)</div>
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
      countLabel: '4 pipelines',
      speed: 0.40,
      cards: [
        {
          id: 'qwen-arabic-lora',
          caption: 'Qwen2.5-1.5B Arabic News fine-tuning with LoRA r=64',
          theme: 'theme-obsidian',
          visual: `
            <div class="mini-window">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>W&amp;B · Qwen2.5-1.5B-Instruct · BF16</span></div>
              <svg viewBox="0 0 260 56" style="width:100%;height:52px;">
                <polyline fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1" points="0,48 260,48"/>
                <path d="M4,8 C45,18 90,34 148,41 C195,46 232,47 256,48" fill="none" stroke="#eb4d6d" stroke-width="2.4"/>
              </svg>
              <div style="font-size:9px;opacity:0.68;">LoRA rank=64 · Cosine LR · Converged cleanly</div>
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
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>Arabic SFT Corpus · 2,700+ Samples</span></div>
              <div class="mini-research-title" style="font-size:15px;">Structured Instruction<br>Synthesis Pipeline</div>
              <div style="font-size:9.5px;opacity:0.7;">Teacher: GPT-OSS-120B → Student: Qwen2.5-1.5B</div>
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
              <div class="mini-pill-bar"><span class="mini-dot-green"></span><span>vLLM OpenAI-Compatible Server</span></div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px;">
                <div style="padding:7px;border-radius:6px;background:rgba(255,255,255,0.05);">
                  <div style="font-size:8.5px;opacity:0.6;">TTFT</div>
                  <div style="font-size:14px;font-weight:700;color:#eb4d6d;">142 ms</div>
                </div>
                <div style="padding:7px;border-radius:6px;background:rgba(255,255,255,0.05);">
                  <div style="font-size:8.5px;opacity:0.6;">PRECISION</div>
                  <div style="font-size:14px;font-weight:700;">BF16</div>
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
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>LLaMA-Factory + W&amp;B Runs</span></div>
              <div class="mini-token-chips"><span class="hi">lr: cosine</span><span>r: 64</span><span>alpha: 128</span><span>bf16: true</span></div>
              <div style="margin-top:8px;font-size:9px;opacity:0.6;">eval_loss logged every step · zero overfitting</div>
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
      countLabel: '4 labs',
      speed: 0.34,
      cards: [
        {
          id: 'bpe-from-scratch',
          caption: 'Byte Pair Encoding (BPE) tokenizer from scratch',
          theme: 'theme-obsidian',
          visual: `
            <div class="mini-window">
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>BYTE_PAIR_ENCODING · Python</span></div>
              <div class="mini-token-chips">
                <span>"trans"</span><span class="hi">"former"</span><span>"s"</span><span>"_"</span><span class="hi">"tok"</span><span>"en"</span>
              </div>
              <div style="margin-top:8px;font-size:9px;opacity:0.65;">vocab.bpe + encoder.json validated from scratch</div>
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
              <div class="mini-pill-bar"><span class="mini-dot-coral"></span><span>Prompt Engineering Suite</span></div>
              <div class="mini-research-title" style="font-size:15px;">Few-Shot · Typed Outputs<br>Persistent Memory</div>
              <div style="font-size:9px;opacity:0.68;">Buffer · Window · Summary · Local &amp; API LLMs</div>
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
              <div class="mini-pill-bar"><span class="mini-dot-green"></span><span>PyTorch · Autograd &amp; Training</span></div>
              <div class="mini-code" style="padding-left:0;">
                <div><span class="kw">for</span> x, y <span class="kw">in</span> loader:</div>
                <div>&nbsp;&nbsp;loss = criterion(<span class="fn">model</span>(x), y)</div>
                <div>&nbsp;&nbsp;loss.<span class="fn">backward</span>(); opt.<span class="fn">step</span>()</div>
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
                <div class="mini-node" style="background:#eb4d6d;color:#fff;border-color:#eb4d6d;">Self-Attn</div>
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

      return `
        <div class="service-row-wrap" data-row-idx="${rowIdx}">
          <button class="row-badge" type="button" data-card-id="${row.cards[0].id}">
            <span class="row-badge-num">${row.num}</span>
            <span>${row.title}</span>
            <span class="row-badge-meta">· ${row.countLabel}</span>
            <span class="row-badge-arrow" aria-hidden="true">↗</span>
          </button>
          <div class="service-scroller" data-speed="${row.speed}">
            <div class="service-track">${cardsHtml}${cardsHtml}${cardsHtml}</div>
          </div>
        </div>`;
    }).join('');

    // Smooth infinite auto-scroll + hover slow-down + drag-to-explore!
    document.querySelectorAll('.service-scroller').forEach((scroller, idx) => {
      const baseSpeed = parseFloat(scroller.dataset.speed) || 0.4;
      let isHovered = false;
      let isDragging = false;
      let startX = 0;
      let startScroll = 0;
      let moved = false;
      let pos = idx % 2 === 1 ? 180 : 0;
      scroller.scrollLeft = pos;

      scroller.addEventListener('mouseenter', () => { isHovered = true; });
      scroller.addEventListener('mouseleave', () => { isHovered = false; isDragging = false; scroller.classList.remove('dragging'); });

      scroller.addEventListener('mousedown', (e) => {
        isDragging = true;
        moved = false;
        startX = e.pageX;
        startScroll = scroller.scrollLeft;
        scroller.classList.add('dragging');
      });

      window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const dx = e.pageX - startX;
        if (Math.abs(dx) > 5) moved = true;
        scroller.scrollLeft = startScroll - dx;
        pos = scroller.scrollLeft;
      });

      window.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        scroller.classList.remove('dragging');
      });

      scroller.addEventListener('click', (e) => {
        if (moved) {
          e.preventDefault();
          e.stopPropagation();
          moved = false;
        }
      }, true);

      if (!reducedMotion) {
        function step() {
          if (!isDragging) {
            const spd = isHovered ? baseSpeed * 0.22 : baseSpeed;
            pos += spd;
            const third = scroller.scrollWidth / 3;
            if (third > 0 && pos >= third * 2) pos -= third;
            scroller.scrollLeft = pos;
          }
          requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }
    });

    servicesRowsEl.querySelectorAll('[data-card-id]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.cardId));
    });
  }

  /* =========================================================================
     6. Experience & Milestones Timeline (100% Authentic Verified Background)
     ========================================================================= */
  const MILESTONES = [
    {
      idx: '01',
      date: '2023 → Now',
      title: 'Minia National University',
      now: true,
      role: 'B.Sc. in Artificial Intelligence — Faculty of Computers & AI',
      loc: 'Minia, Egypt',
      type: 'Degree · 2027',
      href: 'https://github.com/MostafaRabea1212'
    },
    {
      idx: '02',
      date: '2025 → Now',
      title: 'AI Defense Committee',
      now: true,
      role: 'Lead AI Architect — Multi-Agent Academic Defense Capstone',
      loc: 'LangGraph · RAG',
      type: 'Flagship',
      href: 'https://github.com/MostafaRabea1212/Graduation-project'
    },
    {
      idx: '03',
      date: '2025 → 2026',
      title: 'Arabic News LLM Fine-Tuning',
      now: false,
      role: 'Qwen2.5-1.5B LoRA (r=64) · 2,700+ SFT Samples · vLLM Serving',
      loc: 'LLaMA-Factory',
      type: 'LLM Serving',
      cardId: 'qwen-arabic-lora'
    },
    {
      idx: '04',
      date: '2025',
      title: 'Mini-RAG & Agentic AI Suite',
      now: false,
      role: 'Bilingual FastAPI/Qdrant Backend & 12+ Stateful LangGraph Workflows',
      loc: 'Open Source',
      type: 'Systems',
      href: 'https://github.com/MostafaRabea1212/mini-rag'
    },
    {
      idx: '05',
      date: '2024 → 2025',
      title: 'Deep Learning Specialization',
      now: false,
      role: 'DeepLearning.AI — Andrew Ng (Transformers, Attention & Sequence Models)',
      loc: 'DeepLearning.AI',
      type: 'Certified',
      href: 'https://github.com/MostafaRabea1212/pytorch'
    },
    {
      idx: '06',
      date: '2024',
      title: 'Machine Learning Specialization',
      now: false,
      role: 'DeepLearning.AI & Stanford Online — Supervised, Unsupervised & RL',
      loc: 'Stanford Online',
      type: 'Certified',
      href: 'https://github.com/MostafaRabea1212'
    }
  ];

  const expListEl = document.getElementById('expList');
  if (expListEl) {
    expListEl.innerHTML = MILESTONES.map((m) => {
      const action = m.cardId
        ? `<button class="exp-arrow-btn" type="button" data-card-id="${m.cardId}" aria-label="Inspect ${m.title}">↗</button>`
        : `<a class="exp-arrow-btn" href="${m.href}" target="_blank" rel="noopener noreferrer" aria-label="Open ${m.title}">↗</a>`;

      return `
        <article class="exp-row">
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
          ${action}
        </article>`;
    }).join('');

    expListEl.querySelectorAll('[data-card-id]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.cardId));
    });
  }

  /* =========================================================================
     7. Engineering Highlights Strip (Exact Card Aesthetic as Reference Row)
     ========================================================================= */
  const HIGHLIGHTS = [
    {
      body: 'Built Byte Pair Encoding (BPE) subword tokenization completely from scratch in Python — implementing merge tables, encoding, and decoding validated against reference encoder.json and vocab.bpe files.',
      title: 'First-Principles NLP',
      meta: 'BYTE_PAIR_ENCODING · Python · Tokenization'
    },
    {
      body: 'Engineered a production-oriented bilingual Arabic/English RAG backend powered by async FastAPI, Qdrant semantic indexing, MongoDB Motor storage, Docker containers, and a pluggable OpenAI/Groq/Cohere factory.',
      title: 'Production Bilingual RAG',
      meta: 'mini-rag · FastAPI · Qdrant · MongoDB · Docker'
    },
    {
      body: 'Architected 12+ stateful LangGraph agentic workflows featuring Human-in-the-Loop checkpoints, persistent state, shared subgraphs, iterative critique loops, and strict Pydantic input/output guardrails.',
      title: 'Stateful Multi-Agent Systems',
      meta: 'AgenticAI · LangGraph · LangChain · Pydantic'
    },
    {
      body: 'Fine-tuned Qwen2.5-1.5B-Instruct on 2,700+ synthetic Arabic SFT samples with LoRA (rank 64) in BF16 precision using LLaMA-Factory and Weights & Biases, served via an OpenAI-compatible vLLM endpoint.',
      title: 'Arabic LLM Fine-Tuning & vLLM',
      meta: 'Qwen2.5-1.5B · LoRA r=64 · LLaMA-Factory · vLLM'
    }
  ];

  const highlightsTrack = document.getElementById('highlightsTrack');
  if (highlightsTrack) {
    const cardsHtml = HIGHLIGHTS.map(
      (h) => `
      <article class="highlight-card">
        <p class="highlight-quote">${h.body}</p>
        <div>
          <div class="highlight-author">${h.title}</div>
          <div class="highlight-role">${h.meta}</div>
        </div>
      </article>`
    ).join('');
    highlightsTrack.innerHTML = cardsHtml + cardsHtml;
  }

  /* =========================================================================
     8. Project Architecture Deep-Dive Modal
     ========================================================================= */
  const projectModal = document.getElementById('projectModal');

  function openProjectModal(id) {
    const p = ALL_CARDS[id];
    if (!p || !projectModal) return;
    document.getElementById('modalKicker').textContent = p.category;
    document.getElementById('modalTitle').textContent = p.fullTitle;
    document.getElementById('modalSummary').textContent = p.summary;
    document.getElementById('modalHighlights').innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
    document.getElementById('modalTags').innerHTML = p.tags.map((t) => `<span>${t}</span>`).join('');
    document.getElementById('modalGithub').href = p.github;
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
  }

  function closeProjectModal() {
    projectModal?.classList.remove('open');
    projectModal?.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('modalClose')?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  /* =========================================================================
     9. Live Architecture Simulator & Developer Console Modal
     ========================================================================= */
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
      latency: '295 ms',
      tokens: '412 tok',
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
      latency: '810 ms',
      tokens: '1,080 tok',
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
      latency: '142 ms',
      tokens: '256 tok',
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
        if (idx > 0) {
          simNodes[idx - 1]?.classList.remove('active');
          simNodes[idx - 1]?.classList.add('done');
        }
        simNodes[idx]?.classList.add('active');
        document.getElementById('simOutput').textContent = `[0${idx + 1}/05] ${msg}`;
      }, idx * 380));
    });

    simTimers.push(setTimeout(() => {
      simNodes[simNodes.length - 1]?.classList.remove('active');
      simNodes[simNodes.length - 1]?.classList.add('done');
      document.getElementById('simStatus').textContent = 'STATUS: VERIFIED';
      document.getElementById('simLatency').textContent = `LATENCY: ${sc.latency}`;
      document.getElementById('simTokens').textContent = `TOKENS: ${sc.tokens}`;
      document.getElementById('simOutput').textContent = sc.final;
    }, sc.stages.length * 380 + 200));
  }

  document.querySelectorAll('.sim-sc-btn').forEach((b) => b.addEventListener('click', () => runSim(b.dataset.scenario)));
  document.getElementById('simReplay')?.addEventListener('click', () => runSim(currentSim));

  // Console Commands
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

    if (cmd === 'clear') {
      consoleOutput.innerHTML = '<div class="c-muted"># Cleared. Type "help" for commands.</div>';
      return;
    }
    const line = document.createElement('div');
    line.innerHTML = `<span class="c-prompt">mostafa@ai:~$</span> ${esc(cmd)}`;
    consoleOutput.appendChild(line);

    const out = CMD_MAP[cmd] || [`Unknown command: '${cmd}'. Type 'help'.`];
    out.forEach((txt) => {
      const r = document.createElement('div');
      r.className = 'c-res';
      r.textContent = txt;
      consoleOutput.appendChild(r);
    });
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
  }

  document.getElementById('consoleForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    runConsoleCmd(consoleInput.value);
    consoleInput.value = '';
  });
  document.querySelectorAll('.c-chip').forEach((c) => c.addEventListener('click', () => runConsoleCmd(c.dataset.cmd)));

  /* =========================================================================
     10. Contact Form, Clipboard & Toast
     ========================================================================= */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function copyText(text) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(`Copied: ${text}`), () => fallbackCopy(text));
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

  document.querySelectorAll('[data-copy]').forEach((el) => {
    el.addEventListener('click', () => copyText(el.getAttribute('data-copy')));
  });

  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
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
    if (e.key === 'Escape') {
      closeProjectModal();
      closeLabModal();
      setNavOpen(false);
    }
  });
})();
