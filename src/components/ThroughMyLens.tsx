import React from 'react';
import { motion } from 'framer-motion';
import { Aperture, ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

interface ThroughMyLensProps {
  onOpenGallery: () => void;
}

export const ThroughMyLens: React.FC<ThroughMyLensProps> = ({ onOpenGallery }) => {
  return (
    <section id="through-my-lens" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="05 / Photography"
          title="THROUGH MY LENS"
          description="Unscripted frames, natural light studies, and quiet architectural geometry captured between shoots."
        />

        {/* Sleek Animated Arrow Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex items-center sm:justify-end"
        >
          <button
            type="button"
            onClick={onOpenGallery}
            aria-label="Open full photography gallery"
            className="group relative inline-flex items-center gap-4 rounded-full border border-white/15 bg-[#0e0e10] py-2.5 pl-5 pr-2.5 text-xs font-medium uppercase tracking-[0.2em] text-stone-200 transition-all duration-300 hover:border-white/35 hover:text-white hover:shadow-[0_0_28px_rgba(244,243,239,0.12)]"
          >
            <span>Explore Gallery</span>
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#f4f3ef] text-[#070708] transition-transform duration-300 group-hover:scale-105">
              {/* Subtle idle glow ring */}
              <motion.span
                aria-hidden="true"
                animate={{ scale: [1, 1.28, 1], opacity: [0.35, 0, 0.35] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full border border-[#f4f3ef]/60"
              />
              {/* Subtle idle horizontal arrow motion */}
              <motion.span
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex"
              >
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </motion.span>
            </span>
          </button>
        </motion.div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO_DATA.lens.map((frame, idx) => {
          const aspectClass =
            frame.ratio === 'portrait'
              ? 'aspect-[4/5]'
              : frame.ratio === 'landscape'
                ? 'aspect-[16/10]'
                : 'aspect-square';

          return (
            <motion.figure
              key={frame.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              onClick={onOpenGallery}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenGallery();
                }
              }}
              className="group relative cursor-pointer overflow-hidden rounded-xl border border-white/[0.07] bg-[#0e0e10]"
            >
              <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${frame.tone}`} />
                <motion.img
                  src={frame.imageUrl}
                  alt={frame.title}
                  loading="lazy"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 h-full w-full object-cover opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div aria-hidden="true" className="film-grain pointer-events-none absolute inset-0 z-20 opacity-40" />

                <div className="pointer-events-none absolute right-3.5 top-3.5 z-30 rounded-full border border-white/15 bg-black/50 p-2 text-stone-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Aperture className="h-3.5 w-3.5" />
                </div>

                <figcaption className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-10">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-[#f4f3ef]">{frame.title}</p>
                      <p className="text-xs text-stone-400">{frame.location}</p>
                    </div>
                    <span className="font-mono text-[10px] text-stone-400">
                      {frame.camera}
                    </span>
                  </div>
                </figcaption>
              </div>
            </motion.figure>
          );
        })}
      </div>
    </section>
  );
};
