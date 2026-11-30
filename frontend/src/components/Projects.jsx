import React, { useEffect, useState } from 'react';
import { fetchProjects } from '../lib/api.js';

export const DEFAULT_PROJECTS = [
  {
    id: 1,
    featured: true,
    name: 'Adaptive AI Assistant (Multi-LLM Gateway)',
    architecture: '10-Stage Evaluation Gateway',
    statusLabel: 'Production Gateway',
    description:
      'A Multi-LLM routing gateway with a 10-stage evaluation pipeline that dynamically selects Gemini, Llama, and DeepSeek models based on query complexity, reducing token cost by 85%.',
    keyMetric: '85% Token Cost Reduction (Latency: 2.5s -> <50ms)',
    metricBadge: '85% Cost Reduction',
    limitations: [
      'Requires active Redis cache broker for sub-50ms streaming response.',
      'Upstream rate limits bound to Gemini API quota.',
    ],
    github_url: 'https://github.com/shubh7705/Adaptive-AI-Assistant',
    highlights: [
      'Designed 10-stage evaluation pipeline dynamically routing Gemini, Llama, and DeepSeek (85% token cost reduction)',
      'Engineered asynchronous FastAPI backend with Redis caching reducing API latency by 90%+ (2.5s -> <50ms)',
      'Developed scalable REST APIs with Server-Sent Events (SSE), PostgreSQL, and React/Next.js dashboard for real-time token streaming & analytics',
    ],
    tech: [
      'Python', 'FastAPI', 'React', 'Next.js', 'JavaScript',
      'PostgreSQL', 'Redis', 'Docker', 'LangChain', 'Google Gemini API',
    ],
  },
  {
    id: 2,
    featured: false,
    name: 'GIT AI',
    architecture: 'Multi-Agent RAG Code Intelligence',
    statusLabel: 'Verified RAG',
    description:
      'Multi-agent AI platform built with LangGraph and LangChain to automate code reviews, repository understanding, security analysis, and software documentation across 20+ source files using a high-precision RAG pipeline.',
    keyMetric: '85% Context Reduction (Issue Detection Coverage: +30%)',
    metricBadge: '85% Context Reduction',
    limitations: [
      'ChromaDB vector embedding index bound to CPU memory during initial semantic chunking pass across large multi-file trees.',
    ],
    github_url: 'https://github.com/shubh7705/GIT-AI',
    highlights: [
      'Implemented RAG pipeline with semantic code chunking, MiniLM embeddings, and ChromaDB (85% context usage reduction)',
      'Enhanced indexing and retrieval strategies, cutting latency by 70% and boosting issue detection coverage by 30%',
      'Developed FastAPI backend services integrated with PostgreSQL to support model inference, experiment tracking, and REST APIs',
    ],
    tech: [
      'Python', 'FastAPI', 'LangGraph', 'LangChain',
      'ChromaDB', 'PostgreSQL', 'PyTorch', 'REST APIs',
    ],
  },
  {
    id: 3,
    featured: false,
    name: 'TorchGPT: Decoder-Only Transformer from Scratch',
    architecture: '15M-Parameter Transformer',
    statusLabel: '16.2 Perplexity',
    description:
      'A 15M-parameter decoder-only Transformer built from scratch in PyTorch using multi-head self-attention, RoPE embeddings, causal masking, LayerNorm, and autoregressive text generation, trained on 8M+ tokens.',
    keyMetric: '16.2 Validation Perplexity (41% Lower Inference Latency)',
    metricBadge: '16.2 Perplexity',
    limitations: [
      'Context window constrained to trained context length.',
      'Autoregressive generation memory scales with sequence length without KV-cache pruning.',
    ],
    github_url: 'https://github.com/shubh7705/TorchGPT',
    highlights: [
      'Trained on 8M+ tokens across multiple context lengths and attention configs, reaching 16.2 validation perplexity',
      'Optimized inference using mixed precision, KV caching, and decoding strategies (41% lower latency, 34% GPU memory reduction)',
      'Benchmarked multiple model configurations, documenting experimental results and performance trade-offs',
    ],
    tech: [
      'Python', 'PyTorch', 'CUDA', 'NumPy',
      'TensorBoard', 'SentencePiece', 'Mixed Precision Training',
    ],
  },
  {
    id: 4,
    featured: false,
    name: 'WatchWise (Movie Discovery & Social Platform)',
    architecture: 'Full-Stack Recommendation App',
    statusLabel: 'Live Deployed',
    description:
      'A full-stack movie discovery, review, and recommendation platform with dynamic TMDb metadata synchronization, personalized content-based feeds, and community discussion features.',
    keyMetric: '90% Ingestion Effort Drop (40+ Curated Films)',
    metricBadge: '90% Ingestion Drop',
    limitations: [
      'TMDb upstream rate limiting during automated batch CLI catalog ingestion requiring exponential backoff.',
    ],
    github_url: 'https://github.com/shubh7705/WatchWise',
    live_url: 'https://watch-wise.vercel.app/',
    highlights: [
      'Architected a full-stack movie recommendation and community platform with Django REST Framework (object-oriented backend design) and React (Vite), serving 40+ curated films with dynamic TMDb metadata sync and content-based, genre-weighted personalized feeds',
      'Built a custom Python CLI ingestion pipeline that parses plaintext film lists, queries TMDb for posters/trailers, and auto-populates the catalog with duplicate prevention, cutting manual data-entry effort by 90%',
      'Containerized the application with multi-stage Docker Compose on Linux, orchestrating a Gunicorn WSGI backend behind an Nginx reverse proxy for SPA routing, static asset caching, and single-command deployment',
    ],
    tech: [
      'React 19', 'Vite', 'Django REST Framework', 'Python',
      'PostgreSQL', 'Docker', 'Nginx', 'TMDb API', 'Gunicorn',
    ],
  },
];

export default function Projects() {
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [loading, setLoading] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchProjects()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          const merged = data.map((item) => {
            const def = DEFAULT_PROJECTS.find((d) => d.id === item.id) || {};
            return { ...def, ...item };
          });
          setProjects(merged);
        }
      })
      .catch(() => {
        // Gracefully keep DEFAULT_PROJECTS
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [activeProject]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="projects" className="section-cream pt-4">
      <div className="container-shell">
        <p className="eyebrow mb-3">02 / Featured Work</p>
        <div className="section-heading">
          <h2>Model Cards &amp; Systems</h2>
          <span className="section-counter">02 / PROJECTS</span>
        </div>

        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 -mt-4">
          <p className="text-base text-text-ink-muted max-w-2xl leading-relaxed">
            Technical model cards for multi-LLM routing gateways, agentic RAG architectures, and custom Transformer models.
          </p>
          <a
            href="https://github.com/shubh7705"
            target="_blank"
            rel="noopener noreferrer"
            className="link-cta font-mono text-xs uppercase tracking-wider shrink-0"
          >
            <span>View all on GitHub</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        {loading && (
          <p className="font-mono text-xs uppercase tracking-wider text-text-ink-muted mb-6">
            Syncing project registry...
          </p>
        )}

        <div className="card-grid">
          {projects.map((project) => (
            <article
              key={project.id}
              id={`project-card-${project.id}`}
              onClick={() => setActiveProject(project)}
              className={`card flex flex-col justify-between cursor-pointer ${
                project.featured ? 'card--featured' : ''
              }`}
            >
              <div>
                {/* Top Chips Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="chip">
                    {project.architecture || 'System Architecture'}
                  </span>
                  <span className="chip chip--ok">
                    <span className="h-1.5 w-1.5 bg-ok-text" aria-hidden="true" />
                    <span>{project.statusLabel || project.metricBadge || 'Verified'}</span>
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-ink">
                  {project.name}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm text-text-ink-muted leading-relaxed">
                  {project.description}
                </p>

                {/* Verifiable Metrics Box */}
                {project.keyMetric && (
                  <div className="mt-5 border-2 border-ink bg-bg-cream p-3.5 font-mono text-xs text-ink">
                    <span className="font-bold uppercase text-accent">Key Metric: </span>
                    <span>{project.keyMetric}</span>
                  </div>
                )}

                {/* Constraints List */}
                {Array.isArray(project.limitations) && project.limitations.length > 0 && (
                  <div className="mt-4">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-text-ink-muted block mb-1.5">
                      Constraints:
                    </span>
                    <ul className="space-y-1 text-xs font-mono text-text-ink-muted">
                      {project.limitations.map((lim, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-accent font-bold" aria-hidden="true">-</span>
                          <span>{lim}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-5 border-t-2 border-ink">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.slice(0, 6).map((t) => (
                    <span key={t} className="chip chip--idle !text-[10px] !py-1 !px-2">
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 6 && (
                    <span className="chip chip--idle !text-[10px] !py-1 !px-2">
                      +{project.tech.length - 6}
                    </span>
                  )}
                </div>

                {/* Footer Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveProject(project);
                    }}
                    className="link-cta font-bold cursor-pointer"
                  >
                    <span>Details</span>
                    <span aria-hidden="true">&rarr;</span>
                  </button>

                  <div className="flex items-center gap-4">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="link-cta"
                        aria-label={`${project.name} GitHub Repository`}
                      >
                        <span>GitHub</span>
                        <span aria-hidden="true">&rarr;</span>
                      </a>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="link-cta"
                        aria-label={`${project.name} Live Demo`}
                      >
                        <span>Demo</span>
                        <span aria-hidden="true">&rarr;</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Model Card Modal Popup */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(20,18,16,0.7)]"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="card card--static relative w-full max-w-2xl max-h-[85vh] overflow-y-auto !shadow-[8px_8px_0_var(--ink)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b-2 border-ink pb-4">
              <div>
                <span className="eyebrow">
                  {activeProject.architecture || 'System Specification'}
                </span>
                <h3 id="modal-title" className="text-2xl font-semibold text-ink mt-1.5">
                  {activeProject.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-ink bg-bg-cream text-ink hover:bg-accent hover:text-white transition-colors duration-100"
                aria-label="Close modal"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-5 w-5" aria-hidden="true">
                  <path strokeLinecap="square" strokeLinejoin="miter" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="mt-5 space-y-5 text-sm text-ink">
              <p className="leading-relaxed text-base">
                {activeProject.description}
              </p>

              {activeProject.highlights && activeProject.highlights.length > 0 && (
                <div>
                  <h4 className="eyebrow mb-3">
                    Engineering Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {activeProject.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                        <span className="text-accent font-mono font-bold" aria-hidden="true">-</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeProject.keyMetric && (
                <div className="border-2 border-ink bg-bg-cream p-3.5 font-mono text-xs text-ink">
                  <span className="font-bold uppercase text-accent">Verifiable Metric: </span>
                  <span>{activeProject.keyMetric}</span>
                </div>
              )}

              {Array.isArray(activeProject.limitations) && activeProject.limitations.length > 0 && (
                <div className="border-2 border-ink bg-idle-bg p-3.5 font-mono text-xs text-ink">
                  <span className="font-bold uppercase block mb-1.5">System Constraints:</span>
                  <ul className="space-y-1">
                    {activeProject.limitations.map((lim, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-accent font-bold" aria-hidden="true">-</span>
                        <span>{lim}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="eyebrow mb-3">
                  Technologies &amp; Frameworks
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tech.map((t) => (
                    <span key={t} className="chip chip--idle">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-5 border-t-2 border-ink flex flex-wrap items-center justify-end gap-4">
              {activeProject.github_url && (
                <a
                  href={activeProject.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !bg-bg-cream !text-ink"
                >
                  <span>View Repository</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              )}
              {activeProject.live_url && (
                <a
                  href={activeProject.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Launch Live Demo</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
