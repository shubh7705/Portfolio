import React, { useEffect, useState } from 'react';
import { fetchProjects } from '../lib/api.js';

export const DEFAULT_PROJECTS = [
  {
    "id": 1,
    "featured": true,
    "name": "Adaptive AI Assistant (Multi-LLM Gateway)",
    "architecture": "10-Stage Routing Pipeline",
    "statusLabel": "Multi-LLM Gateway",
    "description": "A multi-LLM gateway built on FastAPI and LangGraph that unifies several language model services behind one API. A 10-stage routing and evaluation pipeline selects the model for each query, backed by Redis response caching, PostgreSQL conversation persistence, SSE streaming, and token and cache telemetry. Currently being prepared for production deployment.",
    "keyMetric": "Up to 85% token cost reduction (internal evaluations)",
    "limitations": [
      "Requires active Redis cache broker for sub-50ms streaming response.",
      "Upstream rate limits bound to Gemini API quota."
    ],
    "github_url": "https://github.com/shubh7705/Adaptive-AI-Assistant",
    "tech": [
      "Python",
      "FastAPI",
      "React",
      "Next.js",
      "JavaScript",
      "PostgreSQL",
      "Redis",
      "Docker",
      "LangChain",
      "Google Gemini API",
      "REST APIs",
      "LangGraph",
      "SSE"
    ],
    "secondaryMetric": "Cached-response latency: 2.5 s -> <50 ms"
  },
  {
    "id": 2,
    "featured": false,
    "name": "CodeGraph AI: Graph-Augmented Code Retrieval",
    "architecture": "Graph-Augmented RAG",
    "statusLabel": "Code Retrieval",
    "description": "A repository-level question-answering system that combines AST parsing, semantic vector search, and dependency graph traversal to return source-grounded answers. Tree-sitter parses code with method- and class-level chunking, and Qdrant similarity search, symbol matching, and graph traversal are fused at query time.",
    "keyMetric": "~30% better answer relevance (internal evaluations)",
    "limitations": [],
    "github_url": "https://github.com/shubh7705/CodeGraphAI",
    "tech": [
      "Python",
      "FastAPI",
      "React.js",
      "Qdrant",
      "Tree-sitter",
      "Groq"
    ],
    "secondaryMetric": "500+ code symbols indexed · 1,000+ graph nodes and relationships"
  },
  {
    "id": 3,
    "featured": false,
    "name": "TorchGPT: Decoder-Only Transformer from Scratch",
    "architecture": "15M-Parameter Transformer",
    "statusLabel": "16.2 Perplexity",
    "description": "A 15M-parameter decoder-only Transformer implemented from scratch in PyTorch with multi-head self-attention, Rotary Positional Embeddings (RoPE), causal masking, and autoregressive text generation. Trained on 8M+ tokens, with comparisons across context lengths, positional encodings, and attention configurations.",
    "keyMetric": "16.2 validation perplexity",
    "limitations": [
      "Context window constrained to trained context length.",
      "Autoregressive generation memory scales with sequence length without KV-cache pruning."
    ],
    "github_url": "https://github.com/shubh7705/TorchGPT",
    "tech": [
      "Python",
      "PyTorch",
      "CUDA",
      "NumPy",
      "TensorBoard",
      "SentencePiece",
      "Mixed Precision Training"
    ],
    "secondaryMetric": "~41% lower inference latency and ~34% lower GPU memory with KV caching (own benchmarks)"
  },
  {
    "id": 4,
    "featured": false,
    "name": "WatchWise (Movie Discovery & Social Platform)",
    "architecture": "Full-Stack Recommendation App",
    "statusLabel": "Live Deployed",
    "description": "A full-stack movie discovery, review, and recommendation platform with dynamic TMDb metadata synchronization, personalized content-based feeds, and community discussion features.",
    "keyMetric": "90% Ingestion Effort Drop (40+ Curated Films)",
    "metricBadge": "90% Ingestion Drop",
    "limitations": [
      "TMDb upstream rate limiting during automated batch CLI catalog ingestion requiring exponential backoff."
    ],
    "github_url": "https://github.com/shubh7705/WatchWise",
    "live_url": "https://watch-wise.vercel.app/",
    "highlights": [
      "Architected a full-stack movie recommendation and community platform with Django REST Framework (object-oriented backend design) and React (Vite), serving 40+ curated films with dynamic TMDb metadata sync and content-based, genre-weighted personalized feeds",
      "Built a custom Python CLI ingestion pipeline that parses plaintext film lists, queries TMDb for posters/trailers, and auto-populates the catalog with duplicate prevention, cutting manual data-entry effort by 90%",
      "Containerized the application with multi-stage Docker Compose on Linux, orchestrating a Gunicorn WSGI backend behind an Nginx reverse proxy for SPA routing, static asset caching, and single-command deployment"
    ],
    "tech": [
      "React 19",
      "Vite",
      "Django REST Framework",
      "Python",
      "PostgreSQL",
      "Docker",
      "Nginx",
      "TMDb API",
      "Gunicorn"
    ]
  }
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
            // Older API responses still contain the superseded resume copy.
            if (def.secondaryMetric && !item.secondaryMetric) return def;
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
        <p className="eyebrow mb-3">03 / Projects</p>
        <div className="section-heading">
          <h2>Selected Projects</h2>
          <span className="section-counter">03 / PROJECTS</span>
        </div>

        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 -mt-4">
          <p className="text-base text-text-ink-muted max-w-2xl leading-relaxed">
            Multi-LLM routing, graph-augmented code retrieval, and a Transformer built from scratch.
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
                    {project.secondaryMetric && <span className="block">{project.secondaryMetric}</span>}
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
                    aria-label={`Details for ${project.name}`}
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
                  {activeProject.secondaryMetric && <span className="block">{activeProject.secondaryMetric}</span>}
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
                  aria-label={`View ${activeProject.name} repository`}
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
                  aria-label={`Launch ${activeProject.name} live demo`}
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
