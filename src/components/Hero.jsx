import { useState } from 'react';
import {
  IconArrowRight,
  IconDownload,
  IconScale,
  IconCpu,
  IconSmartphone,
  IconDatabase,
  IconLayers,
  IconAward,
  IconSearch,
  IconChart,
} from './Icons';

const workbenchModes = [
  {
    id: 'lexmanager',
    label: 'LexManager',
    tag: 'LATEST • FULL-STACK + MOBILE',
    title: 'Legal Practice & Case Portal',
    stack: ['Flask API', 'PostgreSQL', 'AngularJS', 'Capacitor'],
    nodes: [
      { name: 'Portal & Android App', meta: 'Neumorphic UI · Token Client Links', icon: IconSmartphone },
      { name: 'JWT Auth & Partner RBAC', meta: 'Case Solver · eCourts Precedents', icon: IconScale },
      { name: 'PostgreSQL + Cloud Vault', meta: '50MB Evidence · Billing Ledger', icon: IconDatabase },
    ],
  },
  {
    id: 'sentinel',
    label: 'Sentinel AI',
    tag: 'ML PREDICTIVE ANALYTICS',
    title: 'AI Road Safety Dashboard',
    stack: ['Python', 'Random Forest', 'Streamlit', 'Data Mining'],
    nodes: [
      { name: 'Accident Data Pipeline', meta: 'Cleaned Regional Traffic Telemetry', icon: IconDatabase },
      { name: 'Random Forest Classifier', meta: 'Regional Risk Propensity Scoring', icon: IconChart },
      { name: 'Multi-Page Streamlit UI', meta: 'Interactive Safety Risk Heatmaps', icon: IconLayers },
    ],
  },
  {
    id: 'edusign',
    label: 'EduSign IoT',
    tag: 'HARDWARE + FLUTTER',
    title: 'Assistive Gesture-to-Speech Glove',
    stack: ['ESP32', 'Flex Sensors', 'Bluetooth SPP', 'Flutter'],
    nodes: [
      { name: '5-Channel Flex Array', meta: '20Hz Analog Gesture Sampling', icon: IconCpu },
      { name: 'ESP32 Wireless Bridge', meta: 'Real-Time Serial Packet Stream', icon: IconLayers },
      { name: 'Flutter Companion App', meta: 'Instant Speech & Digital Text', icon: IconSmartphone },
    ],
  },
];

export default function Hero({ onOpenPalette, onOpenResume }) {
  const [activeMode, setActiveMode] = useState(workbenchModes[0]);

  const techPills = [
    'Python & Flask APIs',
    'React & AngularJS',
    'Flutter & Android SDK',
    'ML & Random Forest',
    'ESP32 & Smart IoT',
    'PostgreSQL & SQLite',
  ];

  const metrics = [
    { value: '6+', label: 'Featured Systems', sub: 'Web · ML · Mobile · IoT' },
    { value: "SIH '25", label: 'Grand Finalist', sub: 'National Software Edition' },
    { value: '87%', label: 'Diploma Distinction', sub: 'VPM Polytechnic, Thane' },
    { value: 'End-to-End', label: 'Systems Builder', sub: 'Hardware to Cloud UI' },
  ];

  return (
    <section id="about" className="relative max-w-6xl mx-auto px-6 pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Editorial Intro */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <div className="neu-pill inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-mono theme-accent font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full theme-dot opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 theme-dot" />
              </span>
              <span>SOFTWARE &amp; SYSTEMS ENGINEER</span>
            </div>

            {/* Editorial Monogram Seal inspired by reference */}
            <div className="neu-inset-sm inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono theme-text-muted">
              <span className="font-bold theme-accent">AS</span>
              <span>&bull;</span>
              <span>KCCEMSR &bull; THANE</span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight theme-text-main leading-[1.06] uppercase">
            Hi, I&apos;m{' '}
            <span className="block sm:inline underline decoration-2 underline-offset-8">
              Aditya Sonar
            </span>
          </h1>

          <p className="text-lg sm:text-xl theme-text-soft font-medium leading-snug max-w-2xl mx-auto lg:mx-0">
            Building production full-stack platforms, ML analytics dashboards, cross-platform mobile apps, and smart ESP32 hardware ecosystems.
          </p>

          <p className="text-sm sm:text-base theme-text-muted leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Bachelor of Engineering (IT) student at K.C. College of Engineering &amp; Management Studies &amp; Research (KCCEMSR), VPM&apos;s Polytechnic IT Diploma Distinction holder, and Smart India Hackathon Grand Finalist. Recently shipped{' '}
            <a href="#projects" className="font-bold theme-accent hover:underline">
              LexManager
            </a>{' '}
            and{' '}
            <a href="#projects" className="font-bold theme-accent hover:underline">
              Sentinel AI
            </a>
            .
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2.5 justify-center lg:justify-start pt-1">
            {techPills.map((pill, idx) => (
              <span
                key={idx}
                className="neu-pill theme-text-soft text-xs font-mono font-medium px-3.5 py-2 rounded-xl"
              >
                {pill}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3.5 justify-center lg:justify-start pt-2">
            <a
              href="#projects"
              className="theme-cta inline-flex items-center gap-2 font-bold px-6 py-3 rounded-2xl"
            >
              <span>View My Work</span>
              <IconArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenPalette}
              className="neu-btn inline-flex items-center gap-2 theme-text-main font-semibold px-5 py-3 rounded-2xl"
            >
              <IconSearch className="w-4 h-4 theme-accent" />
              <span>Quick Jump</span>
              <kbd className="neu-inset-sm text-[10px] font-mono px-1.5 py-0.5 rounded-md theme-text-muted">
                ⌘K
              </kbd>
            </button>

            <button
              onClick={onOpenResume}
              className="neu-btn inline-flex items-center gap-2 theme-text-soft font-semibold px-5 py-3 rounded-2xl text-sm"
            >
              <IconDownload className="w-4 h-4 theme-accent" />
              <span>View Resume</span>
            </button>
          </div>
        </div>

        {/* Right Column: Neumorphic Systems Architecture Workbench */}
        <div className="lg:col-span-5">
          <div className="glass-panel rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full theme-dot opacity-90" />
                <span className="w-2.5 h-2.5 rounded-full theme-dot opacity-60" />
                <span className="w-2.5 h-2.5 rounded-full theme-dot opacity-35" />
              </div>
              <span className="text-[11px] font-mono theme-text-muted">
                systems.architecture
              </span>
              <span className="w-2.5 h-2.5 rounded-full theme-dot animate-pulse" />
            </div>

            <div className="neu-inset-sm grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl">
              {workbenchModes.map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => setActiveMode(mode)}
                  className={`py-2 px-2 rounded-xl text-[11px] font-mono font-semibold transition ${
                    activeMode.id === mode.id
                      ? 'neu-pill theme-accent font-bold'
                      : 'theme-text-muted hover:opacity-100 opacity-80'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <div className="space-y-4 pt-1">
              <div className="flex items-start justify-between gap-2 px-1">
                <div>
                  <span className="text-[10px] font-mono font-bold tracking-wider theme-accent opacity-85">
                    {activeMode.tag}
                  </span>
                  <h2 className="text-base font-bold theme-text-main mt-0.5">
                    {activeMode.title}
                  </h2>
                </div>
                <a
                  href="#projects"
                  className="neu-btn px-2.5 py-1 rounded-lg text-[11px] font-mono theme-accent flex-shrink-0"
                >
                  Inspect &rarr;
                </a>
              </div>

              <div className="space-y-3">
                {activeMode.nodes.map((node, i) => {
                  const NodeIcon = node.icon;
                  return (
                    <div
                      key={i}
                      className="neu-inset-sm flex items-center gap-3.5 p-3 rounded-2xl"
                    >
                      <div className="neu-pill p-2.5 rounded-xl flex-shrink-0">
                        <NodeIcon className="w-4 h-4 theme-accent" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold theme-text-main truncate">
                          {node.name}
                        </div>
                        <div className="text-[11px] font-mono theme-text-muted truncate">
                          {node.meta}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {activeMode.stack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="neu-pill text-[10px] font-mono px-2.5 py-1 rounded-lg theme-text-soft"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Metrics Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 pt-10 mt-12">
        {metrics.map((m, idx) => (
          <div key={idx} className="p-5 rounded-2xl glass-card flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight theme-text-main">
                {m.value}
              </span>
              {idx === 1 && (
                <span className="neu-inset-sm p-2 rounded-xl">
                  <IconAward className="w-4 h-4 theme-accent" />
                </span>
              )}
            </div>
            <div className="mt-2.5">
              <div className="text-xs font-semibold theme-text-soft">{m.label}</div>
              <div className="text-[11px] font-mono theme-text-muted mt-0.5">{m.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
