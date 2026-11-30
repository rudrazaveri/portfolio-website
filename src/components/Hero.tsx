import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Volume2, VolumeX } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.volume = 1;
      void video.play();
    }
    setIsMuted(nextMuted);
  };

  return (
    <section id="hero" className="relative bg-[#070708]">
      {/* Fullscreen 100vh Intro Video — NO text beside the video */}
      <div className="relative h-screen w-full overflow-hidden bg-black">
        {/* Atmospheric fallback gradient behind video */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(40,38,36,0.55)_0%,_rgba(7,7,8,1)_75%)]"
        />

        <video
          ref={videoRef}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="auto"
          aria-label="Cinematic director showreel background"
          className="relative z-10 h-full w-full object-cover opacity-85"
        >
          <source src={PORTFOLIO_DATA.profile.showreelVideoUrl} type="video/mp4" />
        </video>

        {/* Subtle cinematic vignette & bottom fade into the disciplines band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-black/35 via-transparent to-[#070708]"
        />

        {/* Minimal Sound Toggle Button (bottom-right corner) */}
        <motion.button
          type="button"
          onClick={toggleSound}
          aria-label={isMuted ? 'Unmute intro video' : 'Mute intro video'}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="absolute bottom-8 right-6 z-30 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-stone-200 backdrop-blur-md transition-all hover:border-white/40 hover:bg-black/75 hover:text-white sm:right-10"
        >
          {isMuted ? (
            <>
              <VolumeX className="h-3.5 w-3.5 text-stone-300" />
              <span>Sound Off</span>
            </>
          ) : (
            <>
              <Volume2 className="h-3.5 w-3.5 text-[#f4f3ef]" />
              <span>Sound On</span>
            </>
          )}
        </motion.button>

        {/* Minimal scroll cue at bottom of fullscreen video */}
        <motion.a
          href="#disciplines"
          aria-label="Scroll to disciplines"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7, y: [0, 6, 0] }}
          transition={{
            opacity: { delay: 1.0, duration: 0.6 },
            y: { delay: 1.1, duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2 text-stone-300 transition-opacity hover:opacity-100"
        >
          <ArrowDown className="h-5 w-5" />
        </motion.a>
      </div>

      {/* Disciplines Strip — Directly Below the Fullscreen Video */}
      <div
        id="disciplines"
        className="mx-auto max-w-6xl border-b border-white/[0.06] px-6 py-20 sm:py-28"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.11,
              },
            },
          }}
          className="flex flex-col gap-5 sm:gap-7"
        >
          {PORTFOLIO_DATA.disciplines.map((title, idx) => (
            <motion.div
              key={title}
              variants={{
                hidden: { opacity: 0, y: 28 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="group flex items-baseline justify-between border-b border-white/[0.05] pb-4 sm:pb-6"
            >
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f4f3ef] transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl md:text-6xl">
                {title}
              </h2>
              <span className="font-mono text-xs text-stone-500 transition-colors group-hover:text-stone-300">
                0{idx + 1}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
