(() => {
  'use strict';

  /* =========================================================================
     1. Verified Project Catalog (100% GenAI / Agentic AI / RAG / NLP / DL)
     ========================================================================= */
  const PROJECTS = [
    {
      id: 'multi-agent',
      index: '01',
      title: 'LangChain Multi-Agent Research System',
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
      index: '02',
      title: 'Mini RAG System',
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
      index: '03',
      title: 'Agentic AI & LangGraph Engineering Suite',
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
      index: '04',
      title: 'AI Defense Committee (Graduation Project)',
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
      index: '05',
      title: 'Arabic News LLM Fine-Tuning & vLLM Serving',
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
      index: '06',
      title: 'Byte Pair Encoding (BPE) From Scratch',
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
      index: '07',
      title: 'Prompt Engineering & PyTorch Labs',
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

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================================
     2. Toast & Clipboard
     ========================================================================= */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  function copyText(text) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`COPIED: ${text}`),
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
    try {
      document.execCommand('copy');
      showToast(`COPIED: ${text}`);
    } catch (_) {
      showToast(text);
    }
    ta.remove();
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy')));
  });

  /* =========================================================================
     3. Scroll Progress, Navbar State, Active Section & Mobile Drawer
     ========================================================================= */
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks.map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    navbar?.classList.toggle('scrolled', window.scrollY > 36);

    const y = window.scrollY + 150;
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
     4. Live Architecture Simulator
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
        'Mini-RAG Trace Verified — Async PDF/TXT ingestion chunks documents into MongoDB + Qdrant for low-latency bilingual Arabic/English Q&A across pluggable LLM providers.'
    },
    agents: {
      latency: '810 ms',
      tokens: '1,080 tok',
      stages: [
        'Decomposed research topic into structured sub-questions.',
        'Encoded tool queries and constraints for multi-source search.',
        'Fetched evidence and cached structured findings across research tools.',
        'LangGraph stateful router coordinated Writer Agent <-> Evaluator Agent critique loop.',
        'Cleared quality guardrails and compiled final verified report.'
      ],
      final:
        'Multi-Agent Trace Verified — Specialized Research, Writer, and Evaluator agents iterate under quality guardrails until every section passes verification.'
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
        'Fine-Tuned Qwen2.5 Trace Verified — Trained on ~2,700 Arabic SFT samples via LLaMA-Factory (LoRA r=64, BF16, cosine LR) and served via vLLM.'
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
        if (pipeOutput) pipeOutput.textContent = `[0${idx + 1}/05] ${txt}`;
      }, idx * 420);
      pipelineTimers.push(t);
    });

    const endT = setTimeout(() => {
      pipeNodes[pipeNodes.length - 1]?.classList.remove('active');
      pipeNodes[pipeNodes.length - 1]?.classList.add('done');
      if (pipeStatus) pipeStatus.textContent = 'STATUS: VERIFIED';
      if (pipeLatency) pipeLatency.textContent = `LATENCY: ${sc.latency}`;
      if (pipeTokens) pipeTokens.textContent = `TOKENS: ${sc.tokens}`;
      if (pipeOutput) pipeOutput.textContent = sc.final;
    }, sc.stages.length * 420 + 220);
    pipelineTimers.push(endT);
  }

  document.querySelectorAll('.scenario-btn').forEach((btn) => {
    btn.addEventListener('click', () => runPipeline(btn.dataset.scenario));
  });
  document.getElementById('replayPipeline')?.addEventListener('click', () => runPipeline(currentScenario));
  runPipeline('rag');

  /* =========================================================================
     5. Projects Rendering, Filter Tabs & Architecture Modal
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
      <article class="panel project-card" data-project-id="${p.id}">
        <div class="project-top">
          <span class="project-index mono">${p.index}</span>
          <span class="project-cat mono">${escapeHtml(p.categoryLabel)}</span>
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

    projectsGrid.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.openModal));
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
    document.getElementById('modalCategory').textContent = `${p.index} / ${p.categoryLabel.toUpperCase()}`;
    document.getElementById('modalTitle').textContent = p.title;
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
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  /* =========================================================================
     6. Interactive Developer Console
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
      '  clear       — Clear console'
    ],
    whoami: [
      'Mostafa Rabea Shabaan — AI & Agentic Systems Engineer (Egypt)',
      'B.Sc. Artificial Intelligence @ Minia National University (Expected 2027)',
      'Specializing in Multi-Agent Systems, Production RAG, LLM Fine-Tuning & NLP.'
    ],
    projects: [
      '01. LangChain-Multi-Agent-Research-System  [Python · LangChain]',
      '02. mini-rag                               [FastAPI · Qdrant · MongoDB · Docker]',
      '03. AgenticAI                              [LangGraph · HITL · Pydantic · AsyncIO]',
      '04. Graduation-project                     [AI Defense Committee]',
      '05. Arabic News Qwen2.5-1.5B Fine-Tuning   [LoRA r=64 · LLaMA-Factory · vLLM]',
      '06. BYTE_PAIR_ENCODING                     [BPE Subword Tokenizer from scratch]',
      '07. Prompt-Engineering-using-LangChain     [Memory · Few-Shot · Local/API LLMs]'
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
    if (cmd === 'rag-demo') {
      appendLine('Jumping to Live Architecture Telemetry...', 'term-out term-accent');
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
     7. Scroll Reveal & Architectural Metric Counters
     ========================================================================= */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const counters = Array.from(document.querySelectorAll('[data-count]'));

  function animateCounter(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const targetVal = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || '';
    const pad = targetVal < 10 ? 2 : 0;

    function fmt(val) {
      const str = pad ? String(val).padStart(pad, '0') : val.toLocaleString();
      return `${str}${suffix}`;
    }

    if (reducedMotion) {
      el.textContent = fmt(targetVal);
      return;
    }

    const duration = 950;
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(eased * targetVal));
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
    }, 1800);
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
    counters.forEach((c) => animateCounter(c));
  }

  /* =========================================================================
     8. Command Palette (Ctrl + K)
     ========================================================================= */
  const cmdModal = document.getElementById('cmdModal');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');

  const PALETTE_ACTIONS = [
    { label: '01 / Jump to About & Craft', hint: '#about', run: () => jumpTo('#about') },
    { label: '02 / Jump to Live Architecture Simulator', hint: '#pipeline', run: () => jumpTo('#pipeline') },
    { label: '03 / Jump to Selected Projects', hint: '#projects', run: () => jumpTo('#projects') },
    { label: '04 / Jump to Technical Stack', hint: '#skills', run: () => jumpTo('#skills') },
    { label: '05 / Jump to Interactive Console', hint: '#terminal', run: () => jumpTo('#terminal') },
    { label: '06 / Jump to Education & Credentials', hint: '#education', run: () => jumpTo('#education') },
    { label: '07 / Jump to Contact', hint: '#contact', run: () => jumpTo('#contact') },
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
  cmdModal?.addEventListener('click', (e) => {
    if (e.target === cmdModal) closeCmdModal();
  });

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
