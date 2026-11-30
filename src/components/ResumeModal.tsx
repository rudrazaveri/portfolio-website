import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const handleDownloadTxt = () => {
    const { profile, statement, projects, disciplines } = PORTFOLIO_DATA;
    const lines = [
      `${profile.name.toUpperCase()} — ${profile.role}`,
      `${profile.location} | ${profile.email}`,
      '',
      'VISION',
      statement.body,
      '',
      'DISCIPLINES',
      disciplines.join(' · '),
      '',
      'SELECTED WORKS',
      ...projects.map((p) => `• ${p.title} (${p.year}) — ${p.category}: ${p.boxes.join(', ')}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${profile.name.replace(/\s+/g, '_')}_CV.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-white/10 bg-[#0e0e10] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#f4f3ef]">
                  {PORTFOLIO_DATA.profile.name}
                </h3>
                <p className="text-sm text-stone-400">{PORTFOLIO_DATA.profile.role}</p>
                <p className="mt-1 text-xs text-stone-500">
                  {PORTFOLIO_DATA.profile.location} · {PORTFOLIO_DATA.profile.email}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV modal"
                className="rounded-full border border-white/10 p-2 text-stone-400 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm text-stone-300">
              <div>
                <h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-stone-500">
                  Disciplines
                </h4>
                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_DATA.disciplines.map((d) => (
                    <span
                      key={d}
                      className="rounded-md border border-white/[0.08] bg-[#070708] px-3 py-1.5 text-xs text-stone-200"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-2.5 font-mono text-xs uppercase tracking-widest text-stone-500">
                  Selected Works
                </h4>
                <div className="space-y-2.5">
                  {PORTFOLIO_DATA.projects.map((project) => (
                    <div key={project.id} className="rounded-lg border border-white/[0.06] bg-[#070708] p-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-medium text-[#f4f3ef]">
                          {project.title} · <span className="text-stone-400">{project.category}</span>
                        </span>
                        <span className="font-mono text-xs text-stone-500">{project.year}</span>
                      </div>
                      <p className="mt-1 text-xs text-stone-400">{project.boxes.join(' · ')}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-stone-200 transition-colors hover:border-white/30"
              >
                <Printer className="h-3.5 w-3.5" />
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={handleDownloadTxt}
                className="inline-flex items-center gap-2 rounded-full bg-[#f4f3ef] px-4 py-2 text-xs font-medium text-[#070708] transition-colors hover:bg-white"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
