import React from 'react';

const coursework = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Operating Systems',
  'Database Management Systems',
  'Machine Learning',
  'Deep Learning',
  'Probability & Statistics',
];

const milestones = [
  { stat: '400+', label: 'Problems Solved' },
  { stat: '1614', label: 'Max CodeChef Rating (3-Star)' },
];

export default function About() {
  return (
    <section id="about" className="section-cream pt-4 pb-28">
      <div className="container-shell">
        <p className="eyebrow mb-3">04 / About</p>
        <div className="section-heading">
          <h2>About &amp; Credentials</h2>
          <span className="section-counter">04 / ABOUT</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left: Bio & Education Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="max-w-prose space-y-4">
              <p className="text-lg text-ink leading-relaxed font-medium">
                I'm a Computer Science undergraduate at IIIT Nagpur (2023 – 2027) focused on generative AI, multi-LLM orchestration, and backend engineering. As an AI Intern at Protoplast Studio, I work on the Product R&D team building a multi-LLM gateway.
              </p>
              <p className="text-base text-text-ink-muted leading-relaxed">
                Outside work, I build projects to learn how things work underneath: a Transformer written from scratch in PyTorch, and a code retrieval system that combines vector search with dependency graphs.
              </p>
            </div>

            {/* Education Card */}
            <article className="card">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-ink pb-5">
                <div>
                  <span className="eyebrow">Education</span>
                  <h3 className="text-xl font-semibold text-ink mt-1.5">
                    B.Tech in Computer Science and Engineering
                  </h3>
                  <p className="text-sm text-ink mt-1 font-medium">
                    Indian Institute of Information Technology, Nagpur (IIIT Nagpur)
                  </p>
                  <p className="font-mono text-xs text-text-ink-muted mt-1">
                    Nagpur, Maharashtra
                  </p>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-1.5">
                  <span className="chip">CGPA: 7.76</span>
                  <span className="font-mono text-xs font-bold text-text-ink-muted">
                    2023 - 2027
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-text-ink-muted mb-3">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {coursework.map((course) => (
                    <span key={course} className="chip chip--idle">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>

          {/* Right: Milestones & Stats */}
          <div className="lg:col-span-6 space-y-6">
            <span className="eyebrow block">Achievements</span>

            <div className="grid gap-6 sm:grid-cols-2">
              {milestones.map((item) => (
                <div key={item.label} className="card !p-5 flex flex-col justify-between">
                  <div>
                    <div className="text-3xl sm:text-4xl font-semibold text-ink tracking-[-0.03em]">
                      {item.stat}
                    </div>
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent mt-2">
                      {item.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <article className="card !p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-ink">Competitive Programming</h3>
                </div>
                <p className="text-sm text-text-ink-muted leading-relaxed">
                  Solved 400+ coding problems across CodeChef, LeetCode, and GeeksforGeeks; reached a maximum CodeChef rating of 1614 (3-Star).
                </p>
              </article>

              <article className="card !p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-ink">Resource Management Team, E-Summit IIIT Nagpur</h3>
                </div>
                <p className="text-sm text-text-ink-muted leading-relaxed">
                  Led logistics and vendor coordination for 500+ attendees as part of a 15-member Resource Management Team.
                </p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
