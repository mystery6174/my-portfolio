import { useState, useEffect } from 'react';
import { IconDownload, IconSearch } from './Icons';

function ThemeIcon({ theme }) {
  return (
    <div className="relative w-4 h-4">
      <svg
        className={`w-4 h-4 absolute inset-0 transform transition-all duration-300 ${
          theme === 'dark' ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
        }`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"
        />
      </svg>
      <svg
        className={`w-4 h-4 absolute inset-0 transform transition-all duration-300 ${
          theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
        }`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
        />
      </svg>
    </div>
  );
}

const navLinks = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Code', href: '#code-inspector', id: 'code-inspector' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Education', href: '#education', id: 'education' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Achievements', href: '#certifications', id: 'certifications' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ theme, onToggleTheme, onOpenPalette, onOpenResume }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (typeof IntersectionObserver === 'undefined' || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 bg-[#F3E69A]/92 dark:bg-[#1C1F26]/92 backdrop-blur-md ${
        scrolled ? 'shadow-[0_10px_24px_-6px_rgba(75,13,20,0.22)] dark:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.65)]' : ''
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div className="h-[3px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full theme-progress transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-3.5 flex justify-between items-center gap-4">
        {/* Brand Monogram + Name */}
        <a href="#about" className="group flex items-center gap-3 flex-shrink-0">
          <div className="neu-btn w-9 h-9 rounded-xl flex items-center justify-center">
            <span className="text-xs font-mono font-extrabold theme-accent">AS</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-extrabold tracking-wide theme-text-main">
              ADITYA SONAR<span className="theme-accent">.</span>
            </span>
            <span className="text-[10px] font-mono theme-text-muted hidden sm:block mt-0.5">
              Software &amp; Systems
            </span>
          </div>
        </a>

        {/* Desktop Neumorphic Pill Navigation */}
        <nav className="hidden lg:flex items-center gap-1 neu-inset-sm rounded-2xl p-1.5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'neu-pill theme-text-main font-bold'
                    : 'theme-text-muted hover:opacity-100 opacity-85'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={onOpenPalette}
            className="neu-btn inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono theme-text-soft"
            title="Open Quick Command Palette"
          >
            <IconSearch className="w-3.5 h-3.5 theme-accent" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="neu-inset-sm px-1.5 py-0.5 text-[10px] rounded-md theme-text-muted">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={onToggleTheme}
            className="neu-btn p-2.5 rounded-xl theme-text-main"
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to Butter Cream theme' : 'Switch to Developer Terminal theme'}
          >
            <ThemeIcon theme={theme} />
          </button>

          <button
            onClick={onOpenResume}
            className="theme-cta inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl"
          >
            <IconDownload className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 md:hidden">
          <button
            onClick={onOpenPalette}
            className="neu-btn p-2.5 rounded-xl theme-text-main"
            aria-label="Open quick navigation"
          >
            <IconSearch className="w-4 h-4" />
          </button>

          <button
            onClick={onToggleTheme}
            className="neu-btn p-2.5 rounded-xl theme-text-main"
            aria-label="Toggle theme"
          >
            <ThemeIcon theme={theme} />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="neu-btn p-2.5 rounded-xl theme-text-main"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden px-6 pb-6 pt-2">
          <div className="glass-panel rounded-2xl p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeSection === link.id
                      ? 'neu-inset-sm theme-accent font-bold'
                      : 'neu-btn theme-text-soft'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="theme-cta w-full flex items-center justify-center gap-2 text-sm font-bold px-4 py-3 rounded-xl"
            >
              <IconDownload className="w-4 h-4" />
              <span>View / Download Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
