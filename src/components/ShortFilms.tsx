import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { PORTFOLIO_DATA, type ShortFilmItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export const ShortFilms: React.FC = () => {
  const films = PORTFOLIO_DATA.shortFilms;
  const [modalFilm, setModalFilm] = useState<ShortFilmItem | null>(null);

  return (
    <div id="short-films">
      {films.map((film, idx) => {
        const hasMedia = Boolean(film.videoUrl || film.drivePreviewUrl);
        const sectionNumber = idx === 0 ? '03' : '04';

        return (
          <section
            key={film.id}
            id={film.id}
            className="mx-auto max-w-6xl border-t border-white/[0.06] px-6 py-24 sm:py-32"
          >
            <SectionHeading
              eyebrow={`${sectionNumber} / ${film.indexLabel}`}
              title={film.title}
              description={`${film.year} · Runtime ${film.duration}`}
            />

            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Cinematic Frame */}
              <div
                onClick={() => hasMedia && setModalFilm(film)}
                role={hasMedia ? 'button' : undefined}
                tabIndex={hasMedia ? 0 : undefined}
                onKeyDown={(e) => {
                  if (hasMedia && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    setModalFilm(film);
                  }
                }}
                className={`group relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0e0e10] ${
                  hasMedia ? 'cursor-pointer' : ''
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative aspect-[16/9] w-full bg-gradient-to-br ${film.palette} sm:aspect-[21/9]`}
                >
                  {film.thumbnailUrl && (
                    <img
                      src={film.thumbnailUrl}
                      alt={`${film.title} preview`}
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
                        {film.indexLabel} · {film.year}
                      </span>
                      <span>Runtime {film.duration}</span>
                    </div>

                    <div className="flex items-end justify-between gap-4">
                      <h3 className="font-display text-3xl font-semibold tracking-tight text-white/95 sm:text-5xl">
                        {film.title}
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
                    {film.logline}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-sm leading-relaxed text-stone-400 sm:text-base">
                    {film.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {film.roles.map((role) => (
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
          </section>
        );
      })}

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
    </div>
  );
};
