import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow="02 / Selected Works"
        title="Films & Visual Direction"
        description="A curated reel of commercial direction, narrative editing, and motion-driven brand storytelling."
      />

      <div className="space-y-20 sm:space-y-28">
        {PORTFOLIO_DATA.projects.map((project, idx) => {
          const isFire = project.id === 'fire';
          const isKhurja = project.id === 'khurja';

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="group border-b border-white/[0.06] pb-16 last:border-b-0 sm:pb-20"
            >
              {/* Cinematic 16:9 / 21:9 Visual Frame */}
              <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0e0e10]">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative aspect-[16/9] w-full bg-gradient-to-br ${project.palette} sm:aspect-[21/9]`}
                >
                  {/* Dramatic subtle ambient light for Fire & atmospheric grain for all */}
                  <div aria-hidden="true" className="film-grain absolute inset-0 opacity-60" />

                  {isFire && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ opacity: [0.25, 0.5, 0.25], scale: [1, 1.08, 1] }}
                      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 bg-[radial-gradient(circle_at_60%_50%,rgba(153,27,27,0.35),transparent_65%)]"
                    />
                  )}

                  {/* Minimal frame corner markers */}
                  <div className="absolute inset-4 flex flex-col justify-between pointer-events-none sm:inset-6">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-stone-400">
                      <span>0{idx + 1} / {project.year}</span>
                      <span>{project.category}</span>
                    </div>

                    <div className="flex items-end justify-between">
                      <span className="font-display text-4xl font-semibold tracking-tight text-white/90 sm:text-6xl">
                        {project.title}
                      </span>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-transform duration-300 group-hover:scale-110">
                        <Play className="h-4 w-4 fill-current translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Project Editorial Copy */}
              <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <p className="text-lg font-medium leading-snug text-[#f4f3ef]">
                    {project.logline}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-sm leading-relaxed text-stone-400 sm:text-base">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Role / Craft Boxes Below */}
              <div
                className={`mt-8 grid gap-3 ${
                  isKhurja
                    ? 'grid-cols-1 max-w-xs'
                    : project.boxes.length === 4
                      ? 'grid-cols-2 sm:grid-cols-4'
                      : 'grid-cols-1 sm:grid-cols-3'
                }`}
              >
                {project.boxes.map((label, boxIdx) => (
                  <motion.div
                    key={label}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="editorial-surface flex items-center justify-between rounded-lg px-4 py-3.5 transition-colors duration-300"
                  >
                    <span className="text-sm font-medium tracking-tight text-[#f4f3ef]">
                      {label}
                    </span>
                    <span className="font-mono text-[10px] text-stone-500">
                      0{boxIdx + 1}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
