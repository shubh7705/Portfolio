import React, { useState, useEffect } from 'react';

const navLinks = [
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('#top');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 bg-bg-dark transition-all duration-150 ${
        scrolled
          ? 'border-b-2 border-white py-3'
          : 'border-b border-white/25 py-5'
      }`}
    >
      <nav className="container-shell flex items-center justify-between" aria-label="Main Navigation">
        {/* Brand Logo */}
        <a
          href="#top"
          onClick={() => setActiveHash('#top')}
          className="font-mono text-base font-bold tracking-tight text-text-hero hover:text-accent transition-colors duration-100 flex items-center gap-1"
        >
          <span className="text-accent">&lt;</span>
          <span>shubham.dev</span>
          <span className="text-accent">/&gt;</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex md:items-center md:gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link, i) => {
              const isActive = activeHash === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setActiveHash(link.href)}
                    className={`font-mono text-xs uppercase tracking-wider transition-colors duration-100 flex items-center gap-1.5 py-1 ${
                      isActive
                        ? 'text-text-hero font-semibold'
                        : 'text-text-muted hover:text-text-hero hover:font-semibold'
                    }`}
                  >
                    <span className="text-accent">0{i + 1}.</span>
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="/Shubham_Jadhav_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Shubham_Jadhav_Resume.pdf"
            className="btn-outline !py-2 !px-4 !text-xs"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M21 15v4H3v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" x2="12" y1="15" y2="3" />
            </svg>
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center border-2 border-white bg-bg-dark text-text-hero hover:border-accent hover:text-accent transition-colors duration-100"
            aria-label="Toggle mobile navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                <path strokeLinecap="square" strokeLinejoin="miter" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
                <path strokeLinecap="square" strokeLinejoin="miter" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden w-full border-t-2 border-white border-b-2 border-white bg-bg-dark">
          <ul className="flex flex-col font-mono text-base uppercase tracking-wider">
            {navLinks.map((link, i) => (
              <li key={link.href} className="border-b border-white/20">
                <a
                  href={link.href}
                  onClick={() => {
                    setActiveHash(link.href);
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-between px-6 py-4 text-text-hero hover:bg-white/5 hover:text-accent transition-colors duration-100"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-accent text-xs font-bold">0{i + 1}.</span>
                    <span>{link.label}</span>
                  </span>
                  <span className="text-accent" aria-hidden="true">&rarr;</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="px-6 py-5">
            <a
              href="/Shubham_Jadhav_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Shubham_Jadhav_Resume.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-outline w-full text-center"
            >
              <span>Download Resume</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
