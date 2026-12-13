import { useEffect } from 'react';
import { IconArrowUpRight, IconDownload, IconFileText } from './Icons';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#260509]/75 dark:bg-[#000000]/80 p-4 sm:p-6 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="glass-panel rounded-3xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden theme-text-main p-5 sm:p-6 gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="neu-inset-sm p-2.5 rounded-xl theme-accent">
              <IconFileText className="w-5 h-5" />
            </span>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider theme-accent font-semibold">
                Curriculum Vitae
              </span>
              <h3 className="text-xl font-bold theme-text-main">Aditya Sonar — Resume</h3>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neu-btn px-3.5 py-2 rounded-xl text-xs font-mono font-semibold theme-text-main inline-flex items-center gap-1.5"
            >
              <span>Open Tab</span>
              <IconArrowUpRight className="w-3.5 h-3.5 theme-accent" />
            </a>
            <a
              href={resumeUrl}
              download="Aditya_Sonar_Resume.pdf"
              className="theme-cta px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
            >
              <IconDownload className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              onClick={onClose}
              className="neu-btn theme-text-main w-9 h-9 rounded-full flex items-center justify-center focus:outline-none"
              aria-label="Close resume preview"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Recessed PDF Frame */}
        <div className="neu-inset flex-1 rounded-2xl overflow-hidden p-2 bg-[#34080D]/40 dark:bg-[#0A0E14]/60">
          <iframe
            src={resumeUrl}
            title="Aditya Sonar Resume"
            className="w-full h-full rounded-xl bg-white"
          />
        </div>
      </div>
    </div>
  );
}
