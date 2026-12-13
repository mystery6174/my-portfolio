import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  IconSearch,
  IconArrowRight,
  IconDownload,
  IconCopy,
  IconCheck,
  IconSparkles,
  IconCode,
  IconLayers,
  IconMail,
} from './Icons';

function CommandPaletteInner({ onClose, theme, onToggleTheme, onOpenResume }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const commands = useMemo(
    () => [
      { id: 'about', label: 'Go to Overview & Hero', section: 'Navigation', href: '#about', icon: IconSparkles },
      { id: 'projects', label: 'Explore Featured Projects (LexManager, EduSign...)', section: 'Navigation', href: '#projects', icon: IconLayers },
      { id: 'code', label: 'Inspect System Architecture & Code', section: 'Navigation', href: '#code-inspector', icon: IconCode },
      { id: 'experience', label: 'View Data Analyst Internship', section: 'Navigation', href: '#experience', icon: IconArrowRight },
      { id: 'education', label: 'View Education & Grades', section: 'Navigation', href: '#education', icon: IconArrowRight },
      { id: 'skills', label: 'Browse Technical Toolkit', section: 'Navigation', href: '#skills', icon: IconArrowRight },
      { id: 'certifications', label: 'View Achievements & Hackathons', section: 'Navigation', href: '#certifications', icon: IconArrowRight },
      { id: 'contact', label: 'Open Contact & Socials', section: 'Navigation', href: '#contact', icon: IconMail },
      {
        id: 'theme',
        label: `Switch to ${theme === 'dark' ? 'Butter Cream' : 'Developer Terminal'} Mode`,
        section: 'Actions',
        action: () => {
          onToggleTheme();
          onClose();
        },
        icon: IconSparkles,
      },
      {
        id: 'copy-email',
        label: copied ? 'Email Copied to Clipboard' : 'Copy Email (adityaasonar22@gmail.com)',
        section: 'Actions',
        action: () => {
          navigator.clipboard.writeText('adityaasonar22@gmail.com');
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        },
        icon: copied ? IconCheck : IconCopy,
      },
      {
        id: 'resume',
        label: 'Preview / Download Resume (PDF)',
        section: 'Actions',
        action: () => {
          onClose();
          onOpenResume();
        },
        icon: IconDownload,
      },
    ],
    [theme, copied, onToggleTheme, onClose, onOpenResume]
  );

  const filtered = useMemo(
    () =>
      commands.filter(
        (c) =>
          c.label.toLowerCase().includes(query.toLowerCase()) ||
          c.section.toLowerCase().includes(query.toLowerCase())
      ),
    [commands, query]
  );

  const executeCommand = useCallback(
    (cmd) => {
      if (cmd.action) {
        cmd.action();
        return;
      }
      if (cmd.download) {
        const link = document.createElement('a');
        link.href = cmd.href;
        link.download = cmd.download;
        link.target = '_blank';
        link.click();
        onClose();
        return;
      }
      if (cmd.href) {
        const target = document.querySelector(cmd.href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        executeCommand(filtered[selectedIndex]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filtered, selectedIndex, executeCommand, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-[#260509]/70 dark:bg-[#000000]/75 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl glass-panel p-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="neu-inset flex items-center gap-3 px-4 py-3 rounded-2xl mb-3">
          <IconSearch className="w-4 h-4 theme-accent flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to section, project, or action..."
            className="w-full bg-transparent text-sm theme-text-main placeholder:opacity-60 focus:outline-none"
          />
          <kbd className="neu-pill px-2 py-0.5 text-[10px] font-mono rounded-md theme-text-muted">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-1 space-y-1.5">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs font-mono theme-text-muted">
              No matching commands found.
            </div>
          ) : (
            filtered.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => executeCommand(cmd)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition ${
                    isSelected
                      ? 'neu-inset-sm theme-text-main font-semibold'
                      : 'theme-text-soft hover:opacity-100 opacity-85'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`p-1.5 rounded-lg ${isSelected ? 'theme-cta' : 'neu-pill theme-text-muted'}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm truncate">{cmd.label}</span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider theme-text-muted ml-3 flex-shrink-0">
                    {cmd.section}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="mt-3 pt-2.5 neu-divider opacity-40" />
        <div className="pt-2.5 px-2 flex items-center justify-between text-[11px] font-mono theme-text-muted">
          <span>Navigate with ↑ ↓ and Enter</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}

export default function CommandPalette({ isOpen, onClose, theme, onToggleTheme, onOpenResume }) {
  if (!isOpen) return null;
  return (
    <CommandPaletteInner
      onClose={onClose}
      theme={theme}
      onToggleTheme={onToggleTheme}
      onOpenResume={onOpenResume}
    />
  );
}
