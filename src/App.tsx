import { useState } from 'react';
import { AudioPodcast } from './components/AudioPodcast';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PageLoader } from './components/PageLoader';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { ScrollProgress } from './components/ScrollProgress';
import { ShortFilms } from './components/ShortFilms';

export function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#070708] text-[#f4f3ef]">
      <PageLoader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero />
        <Projects />
        <ShortFilms />
        <AudioPodcast />
        <Contact />
      </main>

      <Footer />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
