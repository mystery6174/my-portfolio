import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import ResumeModal from './components/ResumeModal';
import BackToTop from './components/BackToTop';
import Hero from './components/Hero';
import Projects from './components/Projects';
import CodeInspector from './components/CodeInspector';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import ParticleBackground from './components/ParticleBackground';
import { IconGitHub, IconLinkedIn, IconMail } from './components/Icons';

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('portfolio_theme');
      if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    }
    return 'dark'; // Default: Developer Terminal
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio_theme', 'light');
    }
  }, [theme]);

  useEffect(() => {
    const handleShortcut = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen bg-[#F3E69A] dark:bg-[#1C1F26] theme-text-main font-sans antialiased selection:bg-[#520F17]/20 dark:selection:bg-[#34D399]/25 dark:selection:text-[#ECFDF5] relative transition-colors duration-300 overflow-x-hidden">
      {/* Subtle Ambient Editorial Glows */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full bg-[#F3E69A]/[0.07] dark:bg-[#34D399]/[0.08] blur-[120px]" />
        <div className="absolute top-1/2 -right-40 w-[520px] h-[520px] rounded-full bg-[#8C2330]/10 dark:bg-[#2D3642]/30 blur-[130px]" />
      </div>

      {/* Interactive Constellation Particles */}
      <ParticleBackground />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      <main className="relative z-10 pb-16">
        <Hero
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />
        <Projects />
        <CodeInspector />
        <Experience />
        <Education />
        <Skills />
        <Certifications />
        <Contact />
      </main>

      <BackToTop />

      {/* Neumorphic Footer */}
      <footer className="relative z-10 py-10 px-6">
        <div className="max-w-6xl mx-auto glass-panel rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono theme-text-muted">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full theme-dot shadow-sm" />
            <span className="font-bold theme-text-main">ADITYA SONAR</span>
            <span className="opacity-50">&bull;</span>
            <span>Full-Stack, Mobile &amp; IoT Engineer</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/mystery6174"
              target="_blank"
              rel="noopener noreferrer"
              className="neu-btn p-2 rounded-xl theme-text-main hover:opacity-80"
              aria-label="GitHub"
            >
              <IconGitHub className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/aditya-sonar22/"
              target="_blank"
              rel="noopener noreferrer"
              className="neu-btn p-2 rounded-xl theme-text-main hover:opacity-80"
              aria-label="LinkedIn"
            >
              <IconLinkedIn className="w-4 h-4" />
            </a>
            <a
              href="mailto:adityaasonar22@gmail.com"
              className="neu-btn p-2 rounded-xl theme-text-main hover:opacity-80"
              aria-label="Email"
            >
              <IconMail className="w-4 h-4" />
            </a>
            <span className="opacity-40 mx-1">|</span>
            <span>&copy; {new Date().getFullYear()} Aditya Sonar</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
