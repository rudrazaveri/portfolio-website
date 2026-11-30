import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AudioPodcast } from './components/AudioPodcast';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { GalleryPage } from './components/GalleryPage';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PageLoader } from './components/PageLoader';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { ScrollProgress } from './components/ScrollProgress';
import { ShortFilms } from './components/ShortFilms';
import { ThroughMyLens } from './components/ThroughMyLens';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [view, setView] = useState<'home' | 'gallery'>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [view]);

  return (
    <div className="relative min-h-screen bg-[#070708] text-[#f4f3ef]">
      <PageLoader />
      <CustomCursor />
      <ScrollProgress />

      <AnimatePresence mode="wait">
        {view === 'home' ? (
          <motion.div
            key="home-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
          >
            <Navbar onOpenResume={() => setResumeOpen(true)} />
            <main>
              <Hero />
              <Projects />
              <ShortFilms />
              <AudioPodcast />
              <ThroughMyLens onOpenGallery={() => setView('gallery')} />
              <Experience />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        ) : (
          <GalleryPage onBack={() => setView('home')} />
        )}
      </AnimatePresence>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
