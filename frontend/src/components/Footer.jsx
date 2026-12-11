import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-bg-dark text-text-hero border-t border-white/20 py-10">
      <div className="container-shell flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-mono text-xs text-text-hero font-bold uppercase tracking-wider">
            Designed &amp; built by Shubham Pravin Jadhav
          </p>
          <p className="font-mono text-xs text-text-muted mt-1.5">
            React · Tailwind CSS · FastAPI
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href="#top"
            className="link-cta font-mono text-xs uppercase tracking-wider"
          >
            <span>Back to Top</span>
            <span aria-hidden="true">&uarr;</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
