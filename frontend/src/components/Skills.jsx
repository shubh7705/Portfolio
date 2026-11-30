import React from 'react';

const skillGroups = [
  {
    numeral: '01',
    title: 'AI & Machine Learning',
    description: 'LLM agents, RAG architectures & neural modeling',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className="h-5 w-5" aria-hidden="true">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        <rect x="9" y="9" width="6" height="6" />
      </svg>
    ),
    skills: [
      'PyTorch',
      'LangChain',
      'LangGraph',
      'RAG',
      'NLP',
      'Transformer Models',
      'Hugging Face',
    ],
  },
  {
    numeral: '02',
    title: 'Backend Engineering',
    description: 'High-throughput asynchronous APIs & streaming',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className="h-5 w-5" aria-hidden="true">
        <rect width="20" height="8" x="2" y="2" />
        <rect width="20" height="8" x="2" y="14" />
        <line x1="6" x2="6.01" y1="6" y2="6" />
        <line x1="6" x2="6.01" y1="18" y2="18" />
        <line x1="10" x2="18" y1="6" y2="6" />
        <line x1="10" x2="18" y1="18" y2="18" />
      </svg>
    ),
    skills: ['FastAPI', 'Django REST Framework', 'REST APIs', 'PostgreSQL', 'Redis'],
  },
  {
    numeral: '03',
    title: 'Programming Languages',
    description: 'Core languages for systems, algorithms & scripting',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className="h-5 w-5" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" x2="10" y1="4" y2="20" />
      </svg>
    ),
    skills: ['Python', 'C++', 'JavaScript', 'SQL'],
  },
  {
    numeral: '04',
    title: 'Frontend Development',
    description: 'Interactive dashboards & modern responsive web apps',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className="h-5 w-5" aria-hidden="true">
        <rect width="20" height="14" x="2" y="3" />
        <line x1="8" x2="16" y1="21" y2="21" />
        <line x1="12" x2="12" y1="17" y2="21" />
      </svg>
    ),
    skills: ['React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    numeral: '05',
    title: 'Databases & Vector Storage',
    description: 'Relational storage, caching & vector databases',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="4" width="18" height="5" />
        <rect x="3" y="9" width="18" height="6" />
        <rect x="3" y="15" width="18" height="5" />
      </svg>
    ),
    skills: ['PostgreSQL', 'SQL', 'ChromaDB', 'Redis'],
  },
  {
    numeral: '06',
    title: 'Developer Tools & Infra',
    description: 'Deployment, containerization & model tracking',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className="h-5 w-5" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91-3-3 6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    skills: ['Git', 'Docker', 'Nginx', 'Linux', 'TensorBoard'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-cream">
      <div className="container-shell">
        <p className="eyebrow mb-3">01 / Technical Stack</p>
        <div className="section-heading">
          <h2>Technical Skills &amp; Stack</h2>
          <span className="section-counter">6 CATEGORIES</span>
        </div>

        <p className="mb-10 max-w-2xl text-base leading-relaxed text-text-ink-muted -mt-4">
          Hands-on experience in building generative AI systems, production-ready backend services,
          and high-performance full-stack applications.
        </p>

        <div className="card-grid">
          {skillGroups.map((group) => (
            <article key={group.title} className="card flex flex-col justify-between">
              <div>
                <div className="mb-5 flex items-center justify-between border-b-2 border-ink pb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-lg font-bold text-accent">
                      {group.numeral}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center border-2 border-ink bg-bg-cream text-ink">
                      {group.icon}
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold uppercase text-text-ink-muted">
                    {group.skills.length} skills
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-ink">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm text-text-ink-muted leading-relaxed mb-6">
                  {group.description}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2 pt-4 border-t-2 border-ink">
                {group.skills.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
