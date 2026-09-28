import { useState } from 'react'
import { sendContactMessage } from '../lib/api.js'

const initialForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    setFeedback(null)
    try {
      await sendContactMessage(form)
      setStatus('success')
      setFeedback("Thank you! Your message has been sent successfully. I'll get back to you shortly.")
      setForm(initialForm)
    } catch (err) {
      setStatus('error')
      setFeedback(err.message || 'Failed to send message. Please reach out to shubhamjadhav7705@gmail.com directly.')
    }
  }

  return (
    <section id="contact" className="section pb-24">
      <h2 className="section-title">
        <span className="text-accent">04.</span> Get In Touch
      </h2>

      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <p className="leading-relaxed text-slate-700 dark:text-slate-300 transition-colors">
            I am actively seeking software engineering internships, research opportunities, and collaborations in Generative AI, LLM systems, and backend development.
          </p>
          <p className="leading-relaxed text-slate-600 dark:text-slate-400 text-sm transition-colors">
            Whether you have a question about my projects, want to collaborate, or just want to connect, feel free to drop a message!
          </p>

          <div className="space-y-3 pt-2 font-mono text-sm">
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-accent shrink-0" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <a
                href="mailto:shubhamjadhav7705@gmail.com"
                className="transition-colors hover:text-accent underline decoration-slate-300 dark:decoration-slate-700 underline-offset-4"
              >
                shubhamjadhav7705@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-accent shrink-0" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <a
                href="tel:+918208374138"
                className="transition-colors hover:text-accent underline decoration-slate-300 dark:decoration-slate-700 underline-offset-4"
              >
                +91 8208374138
              </a>
            </div>

            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-accent shrink-0" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
              <a
                href="https://github.com/shubh7705"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                github.com/shubh7705
              </a>
            </div>

            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300 transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-accent shrink-0" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452z" />
              </svg>
              <a
                href="https://linkedin.com/in/shubh7705"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                linkedin.com/in/shubh7705
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4 lg:col-span-7">
          <div>
            <label htmlFor="name" className="mb-1.5 block font-mono text-xs text-slate-700 dark:text-slate-300 font-medium transition-colors">
              Your Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              minLength={2}
              maxLength={100}
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Alex Johnson"
              className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-base px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:bg-white dark:focus:bg-base focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block font-mono text-xs text-slate-700 dark:text-slate-300 font-medium transition-colors">
              Your Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="alex@company.com"
              className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-base px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:bg-white dark:focus:bg-base focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block font-mono text-xs text-slate-700 dark:text-slate-300 font-medium transition-colors">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              minLength={10}
              maxLength={2000}
              value={form.message}
              onChange={handleChange}
              placeholder="Let's build something impactful together..."
              className="w-full resize-none rounded-md border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-base px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:bg-white dark:focus:bg-base focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
            />
          </div>

          {feedback && (
            <div
              role="alert"
              className={`rounded-md p-3 text-xs leading-relaxed ${
                status === 'success'
                  ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                  : 'border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-200'
              }`}
            >
              {feedback}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn-primary w-full justify-center py-2.5 font-mono text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === 'sending' ? (
              <span className="flex items-center justify-center gap-2">
                <svg
                  className="h-4 w-4 animate-spin text-accent"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Sending...
              </span>
            ) : (
              'Send Message'
            )}
          </button>
        </form>
      </div>
    </section>
  )
}