import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, Headphones, Pause, Play, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const formatTime = (seconds: number): string => {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export const AudioPodcast: React.FC = () => {
  const { podcast } = PORTFOLIO_DATA;
  const audioRef = useRef<HTMLAudioElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [docxModalOpen, setDocxModalOpen] = useState(false);
  const [audioModalOpen, setAudioModalOpen] = useState(false);

  const hasDirectAudio = Boolean(podcast.audioUrl);
  const hasDriveAudio = Boolean(podcast.driveAudioPreviewUrl);
  const hasDocxPreview = Boolean(podcast.driveDocxPreviewUrl || podcast.docxUrl);

  const togglePlay = () => {
    if (hasDirectAudio && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        void audioRef.current.play();
        setIsPlaying(true);
      }
      return;
    }

    if (hasDriveAudio) {
      setAudioModalOpen(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  const docxEmbedUrl = podcast.driveDocxPreviewUrl
    ? podcast.driveDocxPreviewUrl
    : podcast.docxUrl
      ? `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(podcast.docxUrl)}`
      : '';

  return (
    <section id="podcast" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow={`05 / ${podcast.eyebrow}`}
        title={podcast.title}
        description="Spoken storytelling, director commentary, and accompanying episode script."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Audio Podcast Player Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="editorial-surface flex flex-col justify-between rounded-xl p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-stone-400">
                <Headphones className="h-3.5 w-3.5" />
                Audio Episode
              </span>
              <span className="font-mono text-xs text-stone-500">
                {podcast.year} · {podcast.duration}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#f4f3ef]">
              {podcast.episodeTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-400 sm:text-base">
              {podcast.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {podcast.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-md border border-white/[0.07] bg-[#070708] px-2.5 py-1 font-mono text-[11px] text-stone-400"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          {/* Minimal Audio Controls */}
          <div className="mt-8 rounded-lg border border-white/[0.07] bg-[#070708] p-4">
            {hasDirectAudio && (
              <audio
                ref={audioRef}
                src={podcast.audioUrl}
                onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime ?? 0)}
                onLoadedMetadata={() => setDuration(audioRef.current?.duration ?? 0)}
                onEnded={() => setIsPlaying(false)}
              />
            )}

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={togglePlay}
                disabled={!hasDirectAudio && !hasDriveAudio}
                aria-label={isPlaying ? 'Pause podcast' : 'Play podcast'}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f4f3ef] text-[#070708] transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 fill-current translate-x-0.5" />
                )}
              </button>

              <div className="flex-1">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  disabled={!hasDirectAudio}
                  aria-label="Audio playback progress"
                  className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#f4f3ef] disabled:cursor-default"
                />
                <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-stone-500">
                  <span>{formatTime(currentTime)}</span>
                  <span>
                    {hasDirectAudio
                      ? formatTime(duration)
                      : hasDriveAudio
                        ? 'Click Play to listen'
                        : 'Add audioUrl or driveAudioPreviewUrl'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Paired DOCX Script / Notes Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="editorial-surface flex flex-col justify-between rounded-xl p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#070708] text-stone-300">
                <FileText className="h-4 w-4" />
              </span>
              <span className="rounded-full border border-white/[0.08] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-stone-400">
                DOCX
              </span>
            </div>

            <h3 className="mt-6 font-display text-xl font-semibold text-[#f4f3ef]">
              {podcast.docxLabel}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-400">
              Full spoken transcript, timestamped production notes, and narrative breakdown accompanying the audio episode.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => hasDocxPreview && setDocxModalOpen(true)}
              disabled={!hasDocxPreview}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#f4f3ef] px-4 py-2.5 text-xs font-medium uppercase tracking-widest text-[#070708] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FileText className="h-3.5 w-3.5" />
              Read Script
            </button>

            {podcast.docxUrl && (
              <a
                href={podcast.docxUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium uppercase tracking-widest text-stone-200 transition-colors hover:border-white/35 hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            )}
          </div>
        </motion.div>
      </div>

      {/* Drive Audio Modal (if driveAudioPreviewUrl is used) */}
      <AnimatePresence>
        {audioModalOpen && podcast.driveAudioPreviewUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAudioModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-xl border border-white/10 bg-[#0e0e10]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
                <span className="font-display text-base font-medium text-[#f4f3ef]">
                  {podcast.episodeTitle}
                </span>
                <button
                  type="button"
                  onClick={() => setAudioModalOpen(false)}
                  aria-label="Close audio modal"
                  className="rounded-full border border-white/15 p-2 text-stone-300 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <iframe
                src={podcast.driveAudioPreviewUrl}
                title={podcast.episodeTitle}
                allow="autoplay"
                className="h-64 w-full border-0 bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DOCX Document Preview Modal */}
      <AnimatePresence>
        {docxModalOpen && docxEmbedUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDocxModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#0e0e10] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
                <div>
                  <h3 className="font-display text-lg font-medium text-[#f4f3ef]">
                    {podcast.docxLabel}
                  </h3>
                  <p className="font-mono text-[11px] text-stone-400">
                    {podcast.episodeTitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDocxModalOpen(false)}
                  aria-label="Close document preview"
                  className="rounded-full border border-white/15 p-2 text-stone-300 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <iframe
                src={docxEmbedUrl}
                title={podcast.docxLabel}
                className="h-[75vh] w-full border-0 bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
