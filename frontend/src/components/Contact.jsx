import React, { useState } from 'react';
import { sendContactMessage } from '../lib/api.js';

const initialForm = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setFeedback(null);
    try {
      await sendContactMessage(form);
      setStatus('success');
      setFeedback('Thank you. Your message has been sent successfully. I will get back to you shortly.');
      setForm(initialForm);
    } catch (err) {
      setStatus('error');
      setFeedback(err.message || 'Failed to send message. Please reach out to shubhamjadhav7705@gmail.com directly.');
    }
  };

  return (
    <section id="contact" className="section-dark">
      <div className="container-shell">
        <p className="eyebrow mb-3">05 / Contact</p>
        <div className="section-heading section-heading--dark">
          <h2>Connect &amp; Inquiries</h2>
          <span className="section-counter">05 / CONTACT</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-5">
            <p className="text-lg leading-relaxed text-text-hero">
              I'm currently an AI Intern at Protoplast Studio and open to further internship, research, and collaboration opportunities in generative AI, LLM systems, and backend development.
            </p>
            <p className="text-sm leading-relaxed text-text-muted">
              Whether you have a technical question regarding my architectures, want to discuss an open role, or explore a collaboration, feel free to drop a message.
            </p>

            <div className="pt-2 space-y-3 font-mono text-xs sm:text-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-white/25 p-4">
                <div className="flex items-center gap-3 text-text-muted">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-accent shrink-0" aria-hidden="true">
                    <path strokeLinecap="square" strokeLinejoin="miter" d="M3 6h18v12H3V6zm0 0l9 7 9-7" />
                  </svg>
                  <span className="uppercase tracking-wider">Email</span>
                </div>
                <a
                  href="mailto:shubhamjadhav7705@gmail.com"
                  className="link-cta break-all"
                >
                  <span>shubhamjadhav7705@gmail.com</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-white/25 p-4">
                <div className="flex items-center gap-3 text-text-muted">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-accent shrink-0" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <rect width="4" height="4" x="2" y="2" />
                  </svg>
                  <span className="uppercase tracking-wider">LinkedIn</span>
                </div>
                <a
                  href="https://linkedin.com/in/shubh7705"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-cta"
                >
                  <span>linkedin.com/in/shubh7705</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-white/25 p-4">
                <div className="flex items-center gap-3 text-text-muted">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 text-accent shrink-0" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <rect x="10" y="8" width="4" height="4" />
                  </svg>
                  <span className="uppercase tracking-wider">Location</span>
                </div>
                <span className="text-text-hero">Nagpur, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {/* Right Column: Cream Card Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="card card--on-dark space-y-5"
            >
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-ink mb-2">
                  Name <span className="text-accent">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="brutal-input"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-ink mb-2">
                  Email Address <span className="text-accent">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="brutal-input"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-ink mb-2">
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Discuss an opportunity, project, or question..."
                  className="brutal-input resize-y"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`p-3.5 font-mono text-xs border-2 ${
                    status === 'success'
                      ? 'border-ok-text bg-ok-bg text-ok-text'
                      : 'border-accent bg-tag-bg text-ink'
                  }`}
                >
                  {feedback}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <svg className="h-4 w-4 animate-spin text-white" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="4" y="4" width="16" height="16" stroke="currentColor" strokeWidth="3" className="opacity-35" />
                      <path fill="currentColor" d="M4 4h8v4H8v4H4V4z" />
                    </svg>
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <span aria-hidden="true">&rarr;</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
