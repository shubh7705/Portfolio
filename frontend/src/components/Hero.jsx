import React from 'react';

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/shubh7705',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/shubh7705',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:shubhamjadhav7705@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true">
        <path strokeLinecap="square" strokeLinejoin="miter" d="M3 6h18v12H3V6zm0 0l9 7 9-7" />
      </svg>
    ),
  },
];

export default function Hero() {
  return (
    <section id="top" className="section-dark pt-36 pb-24">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="chip chip--ok">
              <span className="h-2 w-2 bg-ok-text status-dot-pulse" aria-hidden="true" />
              <span>Available for AI/ML & Backend Roles</span>
            </div>

            <p className="eyebrow">AI/ML & Backend Developer</p>

            <h1 className="text-text-hero text-[clamp(2.5rem,6vw,4.5rem)] font-semibold tracking-[-0.03em] leading-[1.05]">
              Shubham Pravin
              <br />
              Jadhav
            </h1>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-text-muted">
              B.Tech Computer Science & Engineering student at{' '}
              <span className="text-text-hero font-medium">IIIT Nagpur</span> building high-throughput Multi-LLM gateways,
              multi-agent RAG architectures, and custom Transformer models from scratch with{' '}
              <span className="font-mono text-text-hero">PyTorch</span>,{' '}
              <span className="font-mono text-text-hero">FastAPI</span>, and{' '}
              <span className="font-mono text-text-hero">LangGraph</span>.
            </p>

            {/* Primary Actions */}
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <a href="#projects" className="btn-primary btn-primary--on-dark">
                <span>View projects</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
              <a href="#contact" className="btn-outline">
                <span>Contact Me</span>
              </a>
              <a
                href="/Shubham_Jadhav_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Shubham_Jadhav_Resume.pdf"
                className="link-cta font-mono text-sm uppercase tracking-wider px-2 py-2"
              >
                <span>Download resume</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>

            {/* Social Square Icon Buttons */}
            <div className="mt-4 flex items-center gap-4 pt-6 border-t border-white/20 w-full">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted">Connect:</span>
              <ul className="flex items-center gap-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={s.label === 'Email' ? '_self' : '_blank'}
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center border-2 border-white bg-bg-dark text-text-hero transition-colors duration-100 hover:border-accent hover:text-accent"
                    >
                      {s.icon}
                      <span className="sr-only">{s.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Framed Spec Card */}
          <div className="lg:col-span-5">
            <aside className="card card--on-dark !p-0">
              <div className="flex items-center justify-between border-b-2 border-ink bg-bg-cream px-5 py-3 font-mono text-xs text-ink">
                <span className="font-bold uppercase tracking-wider">spec: engineer.json</span>
                <span className="chip chip--idle !py-0.5 !px-2 !text-[10px]">UTF-8</span>
              </div>
              <div className="p-6 font-mono text-xs sm:text-sm space-y-2.5 text-ink">
                <p className="text-text-ink-muted">&#123;</p>
                <p className="pl-4">
                  <span className="text-accent font-bold">"name":</span>{' '}
                  <span>"Shubham Jadhav"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-accent font-bold">"institute":</span>{' '}
                  <span>"IIIT Nagpur"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-accent font-bold">"degree":</span>{' '}
                  <span>"B.Tech CSE"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-accent font-bold">"cgpa":</span>{' '}
                  <span className="font-bold">7.76</span>,
                </p>
                <p className="pl-4">
                  <span className="text-accent font-bold">"batch":</span>{' '}
                  <span>"2023 - 2027"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-accent font-bold">"codechef":</span>{' '}
                  <span>"3-Star (1614)"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-accent font-bold">"status":</span>{' '}
                  <span className="text-ok-text font-bold">"Production-Ready"</span>
                </p>
                <p className="text-text-ink-muted">&#125;</p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
