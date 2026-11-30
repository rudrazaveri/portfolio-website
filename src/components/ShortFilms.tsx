import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react';
import { PORTFOLIO_DATA, type ShortFilmItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export const ShortFilms: React.FC = () => {
  const films = PORTFOLIO_DATA.shortFilms;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [modalFilm, setModalFilm] = useState<ShortFilmItem | null>(null);

  const currentFilm = films[activeIndex];
  const hasMedia = Boolean(currentFilm.videoUrl || currentFilm.drivePreviewUrl);

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % films.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + films.length) % films.length);
  };

  return (
    <section id="short-films" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="03 / Short Films"
          title="Narrative Shorts"
          description="Two-part short film showcase — switch between chapters using the controls."
        />

        {/* Next / Previous Film Switcher */}
        <div className="mb-14 flex items-center gap-3">
          <span className="mr-2 font-mono text-xs tracking-widest text-stone-400">
            0{activeIndex + 1} / 0{films.length}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous short film"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0e0e10] text-stone-300 transition-all hover:border-white/35 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next short film"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#f4f3ef] px-4 py-2.5 text-xs font-medium uppercase tracking-widest text-[#070708] transition-all hover:bg-white"
          >
            <span>Next Film</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* Active Short Film Card */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.article
            key={currentFilm.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -36 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Cinematic Frame */}
            <div
              onClick={() => hasMedia && setModalFilm(currentFilm)}
              role={hasMedia ? 'button' : undefined}
              tabIndex={hasMedia ? 0 : undefined}
              onKeyDown={(e) => {
                if (hasMedia && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  setModalFilm(currentFilm);
                }
              }}
              className={`group relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0e0e10] ${
                hasMedia ? 'cursor-pointer' : ''
              }`}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={`relative aspect-[16/9] w-full bg-gradient-to-br ${currentFilm.palette} sm:aspect-[21/9]`}
              >
                {currentFilm.thumbnailUrl && (
                  <img
                    src={currentFilm.thumbnailUrl}
                    alt={`${currentFilm.title} preview`}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="absolute inset-0 h-full w-full object-cover opacity-65 transition-opacity duration-500 group-hover:opacity-85"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/50"
                />
                <div aria-hidden="true" className="film-grain absolute inset-0 opacity-60" />

                <div className="pointer-events-none absolute inset-4 flex flex-col justify-between sm:inset-6">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">
                    <span>
                      {currentFilm.indexLabel} · {currentFilm.year}
                    </span>
                    <span>Runtime {currentFilm.duration}</span>
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <h3 className="font-display text-3xl font-semibold tracking-tight text-white/95 sm:text-5xl">
                      {currentFilm.title}
                    </h3>
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-4 w-4 fill-current translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Editorial Copy + Role Tags */}
            <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-lg font-medium leading-snug text-[#f4f3ef]">
                  {currentFilm.logline}
                </p>
              </div>
              <div className="lg:col-span-7">
                <p className="text-sm leading-relaxed text-stone-400 sm:text-base">
                  {currentFilm.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {currentFilm.roles.map((role) => (
                    <span
                      key={role}
                      className="rounded-lg border border-white/[0.08] bg-[#0e0e10] px-3.5 py-1.5 text-xs font-medium text-stone-300"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      {/* Short Film Lightbox Player */}
      <AnimatePresence>
        {modalFilm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalFilm(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-xl border border-white/10 bg-[#0e0e10] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
                <div>
                  <h3 className="font-display text-lg font-medium text-[#f4f3ef]">
                    {modalFilm.title}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-stone-400">
                    {modalFilm.indexLabel} · {modalFilm.duration}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalFilm(null)}
                  aria-label="Close short film player"
                  className="rounded-full border border-white/15 p-2 text-stone-300 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="aspect-video w-full bg-black">
                {modalFilm.videoUrl ? (
                  <video
                    src={modalFilm.videoUrl}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full"
                  />
                ) : modalFilm.drivePreviewUrl ? (
                  <iframe
                    src={modalFilm.drivePreviewUrl}
                    title={modalFilm.title}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
