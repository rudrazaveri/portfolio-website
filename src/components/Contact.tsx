import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  const socials = [
    { label: 'Instagram', href: PORTFOLIO_DATA.profile.instagram },
    { label: 'Vimeo', href: PORTFOLIO_DATA.profile.vimeo },
    { label: 'LinkedIn', href: PORTFOLIO_DATA.profile.linkedin },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow="06 / Inquiries"
        title="Let’s create together"
        description="Available for commercial direction, brand films, editorial cuts, and creative collaborations worldwide."
      />

      <div className="grid gap-10 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-6 lg:col-span-5"
        >
          <div className="editorial-surface rounded-xl p-6">
            <span className="font-mono text-xs uppercase tracking-widest text-stone-500">
              Direct Contact
            </span>
            <p className="mt-2 text-lg font-medium text-[#f4f3ef]">
              {PORTFOLIO_DATA.profile.email}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PORTFOLIO_DATA.profile.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#f4f3ef] px-4 py-2 text-xs font-medium text-[#070708] transition-colors hover:bg-white"
              >
                <Mail className="h-3.5 w-3.5" />
                Email Me
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-stone-300 transition-colors hover:border-white/30 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="editorial-surface rounded-xl p-6">
            <span className="font-mono text-xs uppercase tracking-widest text-stone-500">
              Channels
            </span>
            <div className="mt-4 divide-y divide-white/[0.06]">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between py-3 text-sm text-stone-300 transition-colors hover:text-white"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-stone-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="editorial-surface rounded-xl p-6 sm:p-8 lg:col-span-7"
        >
          {submitted ? (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#f4f3ef]">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-medium text-[#f4f3ef]">Inquiry sent</h3>
              <p className="mt-2 max-w-sm text-sm text-stone-400">
                Thank you for reaching out. I will respond within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-stone-300 transition-colors hover:border-white/30 hover:text-white"
              >
                Send another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs text-stone-400">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-white/10 bg-[#070708] px-4 py-3 text-sm text-[#f4f3ef] placeholder-stone-600 outline-none transition-colors focus:border-white/30"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs text-stone-400">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder="you@studio.com"
                    className="w-full rounded-lg border border-white/10 bg-[#070708] px-4 py-3 text-sm text-[#f4f3ef] placeholder-stone-600 outline-none transition-colors focus:border-white/30"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs text-stone-400">
                  Project Brief
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder="Share your vision, timeline, or role..."
                  className="w-full resize-none rounded-lg border border-white/10 bg-[#070708] px-4 py-3 text-sm text-[#f4f3ef] placeholder-stone-600 outline-none transition-colors focus:border-white/30"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f4f3ef] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#070708] transition-colors hover:bg-white sm:w-auto"
              >
                <Send className="h-3.5 w-3.5" />
                Send Inquiry
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
