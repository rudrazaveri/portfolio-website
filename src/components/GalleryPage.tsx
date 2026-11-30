import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Maximize2, X } from 'lucide-react';
import { type GalleryFrame, PORTFOLIO_DATA } from '../data/portfolio';

interface GalleryPageProps {
  onBack: () => void;
}

const FORMAT_ASPECT: Record<GalleryFrame['format'], string> = {
  'tall-portrait': 'aspect-[3/5]',
  'wide-cinematic': 'aspect-[16/9]',
  'small-square': 'aspect-square',
  'vertical-narrow': 'aspect-[2/3]',
  'large-feature': 'aspect-[4/5]',
};

const MasonryCard: React.FC<{
  frame: GalleryFrame;
  index: number;
  onSelect: (frame: GalleryFrame) => void;
}> = ({ frame, index, onSelect }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.65,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={() => onSelect(frame)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(frame);
        }
      }}
      className="group relative cursor-pointer overflow-hidden rounded-xl border border-white/[0.07] bg-[#0e0e10]"
    >
      <div className={`relative w-full overflow-hidden ${FORMAT_ASPECT[frame.format]}`}>
        {/* Subtle loading shimmer */}
        {!loaded && (
          <div className="absolute inset-0 animate-pulse bg-zinc-900/80" />
        )}

        <motion.img
          src={frame.imageUrl}
          alt={frame.title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full w-full object-cover transition-all duration-700 ${
            loaded ? 'opacity-90 blur-0 group-hover:opacity-100' : 'opacity-0 blur-sm'
          }`}
        />

        <div
          aria-hidden="true"
          className="film-grain pointer-events-none absolute inset-0 opacity-35"
        />

        {/* Minimal expand hint */}
        <span className="pointer-events-none absolute right-3.5 top-3.5 rounded-full border border-white/15 bg-black/50 p-2 text-stone-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" />
        </span>

        {/* Minimal caption overlay on hover */}
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5 pt-14 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="font-display text-base font-medium text-[#f4f3ef]">
                {frame.title}
              </p>
              <p className="mt-0.5 text-xs text-stone-400">
                {frame.location} · {frame.year}
              </p>
            </div>
            <span className="font-mono text-[10px] text-stone-400">
              {frame.camera}
            </span>
          </div>
        </figcaption>
      </div>
    </motion.figure>
  );
};

export const GalleryPage: React.FC<GalleryPageProps> = ({ onBack }) => {
  const [selectedFrame, setSelectedFrame] = useState<GalleryFrame | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  });

  // Soft parallax offsets for asymmetrical masonry columns
  const yCol1 = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const yCol2 = useTransform(scrollYProgress, [0, 1], [24, -48]);
  const yCol3 = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const frames = PORTFOLIO_DATA.galleryFrames;
  const col1 = frames.filter((_, i) => i % 3 === 0);
  const col2 = frames.filter((_, i) => i % 3 === 1);
  const col3 = frames.filter((_, i) => i % 3 === 2);

  return (
    <motion.div
      key="gallery-page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-[#070708] text-[#f4f3ef]"
    >
      {/* Minimal Sticky Gallery Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#070708]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium uppercase tracking-widest text-stone-200 transition-colors hover:border-white/35 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            Back
          </button>

          <span className="font-mono text-xs uppercase tracking-[0.25em] text-stone-400">
            Through My Lens
          </span>

          <span className="hidden font-mono text-xs text-stone-500 sm:inline">
            {frames.length} Frames
          </span>
        </div>
      </header>

      {/* Editorial Gallery Hero Intro */}
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-stone-500">
            Visual Archive
          </span>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#f4f3ef] sm:text-6xl">
            THROUGH MY LENS
          </h1>
          <p className="mt-4 text-base leading-relaxed text-stone-400">
            An asymmetrical moodboard of light, shadow, architecture, and fleeting moments—shot on 35mm and digital cinema glass.
          </p>
        </motion.div>
      </div>

      {/* Pinterest-Style Asymmetrical Masonry Board */}
      <div ref={gridRef} className="mx-auto max-w-7xl px-6 pb-32">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <motion.div style={{ y: yCol1 }} className="flex flex-col gap-6 lg:gap-8">
            {col1.map((frame, idx) => (
              <MasonryCard
                key={frame.id}
                frame={frame}
                index={idx}
                onSelect={setSelectedFrame}
              />
            ))}
          </motion.div>

          <motion.div style={{ y: yCol2 }} className="flex flex-col gap-6 lg:mt-10 lg:gap-8">
            {col2.map((frame, idx) => (
              <MasonryCard
                key={frame.id}
                frame={frame}
                index={idx + 1}
                onSelect={setSelectedFrame}
              />
            ))}
          </motion.div>

          <motion.div style={{ y: yCol3 }} className="flex flex-col gap-6 md:col-span-2 lg:col-span-1 lg:mt-4 lg:gap-8">
            {col3.map((frame, idx) => (
              <MasonryCard
                key={frame.id}
                frame={frame}
                index={idx + 2}
                onSelect={setSelectedFrame}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Minimal Lightbox View */}
      <AnimatePresence>
        {selectedFrame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFrame(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#0e0e10]"
            >
              <button
                type="button"
                onClick={() => setSelectedFrame(null)}
                aria-label="Close image preview"
                className="absolute right-4 top-4 z-10 rounded-full border border-white/15 bg-black/60 p-2 text-stone-300 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={selectedFrame.imageUrl}
                alt={selectedFrame.title}
                className="max-h-[75vh] w-full object-contain bg-black"
              />
              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
                <div>
                  <h3 className="font-display text-lg font-medium text-[#f4f3ef]">
                    {selectedFrame.title}
                  </h3>
                  <p className="text-xs text-stone-400">
                    {selectedFrame.location} · {selectedFrame.year}
                  </p>
                </div>
                <span className="font-mono text-xs text-stone-400">
                  {selectedFrame.camera}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
