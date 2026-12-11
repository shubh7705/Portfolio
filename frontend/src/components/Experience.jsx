import React from 'react';

const responsibilities = [
  'Built Adaptive AI Assistant, a multi-LLM gateway on FastAPI and LangGraph that unifies several language model services, as part of the Product R&D team; currently being prepared for production deployment.',
  'Designed a 10-stage routing and evaluation pipeline for model selection, lowering token costs by up to 85% in internal evaluations.',
  'Added asynchronous request handling and Redis response caching, reducing cached-response latency from 2.5 s to under 50 ms.',
  'Implemented PostgreSQL conversation persistence, Server-Sent Events (SSE) streaming, and telemetry for token usage and cache performance.',
];

export default function Experience() {
  return (
    <section id="experience" className="section-cream">
      <div className="container-shell">
        <p className="eyebrow mb-3">01 / Experience</p>
        <div className="section-heading">
          <h2>Experience</h2>
        </div>
        <article className="card">
          <h3 className="text-2xl font-semibold text-ink">Artificial Intelligence Intern</h3>
          <p className="mt-3 font-mono text-sm">Protoplast Studio LLP · Remote · August 2026 – Present</p>
          <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-text-ink-muted">
            {responsibilities.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-accent font-bold" aria-hidden="true">-</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
