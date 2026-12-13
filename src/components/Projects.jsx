import { useState, useEffect } from 'react';
import { useReveal } from '../hooks/useReveal';
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconFileText,
  IconGitHub,
  IconGlobe,
  IconSparkles,
} from './Icons';

const getAssetPath = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const baseUrl = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';
  return baseUrl + encodeURI(cleanPath);
};

const isVideoFile = (path) => /\.(mp4|webm|ogg)$/i.test(path || '');

const GITHUB_PROFILE_REPOS = 'https://github.com/mystery6174?tab=repositories';

const projectData = [
  {
    id: 'lex-manager',
    featured: true,
    badge: 'NEW • 2026',
    category: 'Web & Mobile Platforms',
    categories: ['Web Platforms', 'Mobile Applications'],
    title: 'LexManager',
    subtitle: 'Full-Stack Legal Practice & Case Management Suite',
    description:
      'A full-stack law firm portal and Capacitor Android app built with Python Flask, PostgreSQL, and a Neumorphic AngularJS UI—featuring JWT role-based access, Case Solver precedents, hearing reminders, billing ledgers, and tokenized client portals.',
    detailedDescription: `LexManager is an end-to-end legal practice management ecosystem engineered to streamline operations for law firms, advocates, and senior managing partners across web and Android.

Core Engineering Capabilities:
• Role-Based Security: HS256 JWT authentication with Senior Managing Partner approval, role assignment, and access revocation workflows.
• Case Solver & eCourts Integration: Structured case strategy builder, chronology timelines, witness tracking, and landmark judgment precedent imports.
• Evidence Vault & Billing: 50MB multi-format file uploads (cloud/local storage abstraction), legal notice tracking, and case fee & expense analytics.
• Client Portal & Mobile Companion: Token-gated shareable client status links, automated email hearing reminders, and a Capacitor Android application (com.lawfirm.manager).`,
    highlights: [
      'JWT Auth & Partner RBAC',
      'Case Solver & eCourts Precedents',
      'PostgreSQL + 50MB Evidence Vault',
      'Capacitor Android Companion',
    ],
    tags: ['Python', 'Flask', 'PostgreSQL', 'AngularJS', 'Capacitor', 'JWT Auth', 'REST API'],
    githubUrl: GITHUB_PROFILE_REPOS,
    thumbnail: 'lexmanager_thumb.svg',
    images: [
      'lexmanager_thumb.svg',
      'lexmanager_architecture.svg',
      'lexmanager_1_dashboard.png',
      'lexmanager_2_matter_notice.png',
      'lexmanager_3_docket_directory.jpg',
      'lexmanager_4_case_summary.jpg',
      'lexmanager_5_case_brief_pdf.jpg',
      'lexmanager_6_documents_folder.jpg',
      'lexmanager_7_billing_invoice.jpg',
      'lexmanager_8_invoice_pdf.png',
      'lexmanager_9_case_strategy.jpg',
      'lexmanager_10_client_portal.png',
      'lexmanager_11_profile_settings.png',
    ],
    documents: [],
  },
  {
    id: 'sentinel-ai',
    badge: 'AI & ML ANALYTICS',
    category: 'AI & Data Science',
    categories: ['AI & Data Science', 'Web Platforms'],
    title: 'Sentinel: AI Road Safety Dashboard',
    subtitle: 'Multi-Page Predictive Road Accident Analytics Platform',
    description:
      'An AI-driven, multi-page predictive analytics dashboard built with Python, Streamlit, and Random Forest machine learning to predict accident risk propensity across regional zones.',
    detailedDescription: `Sentinel is a predictive road safety intelligence platform featured on my resume for data-driven traffic risk evaluation.

Core Capabilities:
• Predictive Risk Modeling: Trained Random Forest classification models in Python (Scikit-Learn) to estimate regional accident propensity from environmental, traffic, and road geometry features.
• Multi-Page Analytics UI: Built an interactive Streamlit dashboard surfacing hotspot trends, safety metrics, and risk scorecards for decision-makers.
• End-to-End Preprocessing: Integrated structured data cleaning, feature engineering, and visual exploration pipelines.`,
    highlights: [
      'Random Forest Risk Classifier',
      'Multi-Page Streamlit Dashboard',
      'Regional Safety Heatmaps',
    ],
    tags: ['Python', 'Random Forest', 'Scikit-Learn', 'Streamlit', 'Data Mining'],
    githubUrl: GITHUB_PROFILE_REPOS,
    thumbnail: 'sentinel_thumb.svg',
    images: [
      'sentinel_thumb.svg',
      'sentinel_1_dashboard.jpg',
      'sentinel_2_map_pins.jpg',
      'sentinel_3_risk_heatmap.jpg',
      'sentinel_4_map_clusters.jpg',
      'sentinel_5_live_alerts.png',
      'sentinel_6_analytics_charts.png',
      'sentinel_7_kpi_header.png',
    ],
    documents: [],
  },
  {
    id: 'food-truck',
    badge: 'LIVE WEB',
    category: 'Web Platforms',
    categories: ['Web Platforms'],
    title: 'Lajoie Food Truck Website',
    subtitle: '3D Claymation Scrollytelling Web Experience',
    description:
      'An immersive 3D web experience for Lajoie Artisan Food Truck in Mumbai, featuring interactive frame-by-frame scrollytelling, ambient bakery audio, preloader animations, and dynamic menu showcases.',
    detailedDescription: `Lajoie Food Truck is a boutique artisan bakery on wheels based in Mumbai, serving sourdough baguettes, fresh croissants, and specialty espresso coffee.

This project delivers a rich interactive 3D web experience featuring scroll-driven claymation frame animation, custom bakery ambient audio controls with Web Audio APIs, responsive preloader sequences, and dynamic product ordering workflows built with Vite and vanilla JS.`,
    highlights: [
      'Scroll-Driven Frame Canvas Engine',
      'Web Audio API Ambient Soundscape',
      'Custom Asset Preloader Pipeline',
    ],
    tags: ['Vite', 'JavaScript (ES6+)', '3D Scrollytelling', 'HTML5 / CSS3', 'Web Audio API'],
    liveUrl: 'https://mystery6174.github.io/Food-truck-mumbai/',
    githubUrl: GITHUB_PROFILE_REPOS,
    thumbnail: 'foodtruck_thumb.png',
    images: [
      'foodtruck_thumb.png',
      'foodtruck_interior.png',
      'foodtruck_1_order_drawer.png',
      'foodtruck_2_menu_drawer.png',
      'foodtruck_3_sourcing_roast.jpg',
      'foodtruck_4_story_truck.jpg',
      'foodtruck_5_confection_magic.jpg',
      'foodtruck_6_cta_bakery.jpg',
      'foodtruck_demo.mp4',
    ],
    documents: [],
  },
  {
    id: 'croshru',
    badge: 'LIVE E-COMMERCE',
    category: 'Web Platforms',
    categories: ['Web Platforms'],
    title: 'Croshru-stores',
    subtitle: 'Full-Stack Crochet E-Commerce Platform',
    description:
      'A modern full-stack e-commerce solution for managing inventory, showcasing hand-crafted crochet products, and processing customer orders seamlessly.',
    detailedDescription: `Croshru-stores is a comprehensive e-commerce platform designed for selling artisan crochet goods online.

It features a responsive dynamic user interface, streamlined catalog navigation, secure ordering mechanisms, and robust backend product catalog management capabilities.`,
    highlights: [
      'Dynamic Catalog & Cart Workflows',
      'MongoDB Inventory Persistence',
      'Responsive Storefront UI',
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    liveUrl: 'https://croshru-store.vercel.app/',
    githubUrl: GITHUB_PROFILE_REPOS,
    thumbnail: 'croshru_thumb.png',
    images: ['croshru_thumb.png', '1-1.png', '1-2.png', '1-3.png', '1-4.png', '1-5.png', '1-6.png'],
    documents: [],
  },
  {
    id: 'edusign',
    badge: 'IOT + FLUTTER',
    category: 'Hardware & Mobile App',
    categories: ['Hardware & IoT', 'Mobile Applications'],
    title: 'EduSign Guardian Glove',
    subtitle: 'Assistive IoT Hardware & Flutter Mobile Application',
    description:
      'An assistive smart glove combining ESP32 microcontrollers, flex sensors, and Flutter mobile application connectivity to convert sign language into real-time speech and digital text.',
    detailedDescription: `The EduSign Guardian Glove is an innovative dual IoT and mobile software ecosystem designed to assist speech- and hearing-impaired individuals.

Built using an ESP32 microcontroller, flex sensors, and accelerometers, the glove maps hand gestures into real-time digital text. This data is transmitted seamlessly to a custom cross-platform mobile companion application built using Flutter, providing an intuitive boundary-free communication experience.`,
    highlights: [
      'ESP32 5-Channel Flex Sensor Array',
      '20Hz Bluetooth Serial Streaming',
      'Flutter Speech & Text Companion',
    ],
    tags: ['ESP32', 'Flutter', 'Sensors', 'IoT', 'Bluetooth / Wireless', 'Mobile App'],
    githubUrl: GITHUB_PROFILE_REPOS,
    thumbnail: 'edusign_logo.jpg',
    images: [
      'edusign_logo.jpg',
      '1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg',
      '7.jpg', '8.jpg', '9.jpg', '10.jpg', '11.jpg', '12.jpg',
      '13.jpg', '14.jpg', '15.jpg', '16.jpg',
    ],
    documents: [
      { name: 'Project Report PDF', url: 'edusign_report.pdf', type: 'PDF' },
      { name: 'Project Report DOCX', url: 'Edusign report.docx', type: 'DOCX' },
      { name: 'Circuit Diagram Schema', url: 'edusign_circuit.png', type: 'IMAGE' },
    ],
  },
  {
    id: 'location-quiz',
    badge: 'ANDROID SDK',
    category: 'Mobile Applications',
    categories: ['Mobile Applications'],
    title: 'Location-Based Quiz System',
    subtitle: 'Native Android App with 2km Geofence Enforcement',
    description:
      'Android assessment application featuring live GPS location tracking and proximity boundary validation before unlocking dynamic quiz sets.',
    detailedDescription: `Developed natively for Android using Java and Gradle, this application implements strict geographic fencing constraints for secure quiz assessments.

The system interfaces with location services APIs to run a dynamic 2-kilometer proximity boundary validation before unlocking quiz question sets, storing student scores reliably using a local SQLite database architecture.`,
    highlights: [
      'Haversine 2km Campus Geofencing',
      'Live GPS Location Verification',
      'Local SQLite Assessment Ledger',
    ],
    tags: ['Android SDK', 'Java', 'Gradle', 'SQLite', 'GPS Location APIs'],
    githubUrl: GITHUB_PROFILE_REPOS,
    thumbnail: 'quiz_logo.png',
    images: ['quiz_dashboard.png', 'quiz_paths.png', 'quiz_question.png', 'quiz_map.png', 'quiz_logo.png'],
    documents: [
      { name: 'MAD Course Microproject PDF', url: 'location-based quiz system report.pdf', type: 'PDF' },
      { name: 'MAD Course Microproject DOCX', url: 'location-based quiz system report.docx', type: 'DOCX' },
    ],
  },
];

const categories = ['All Projects', 'Web Platforms', 'AI & Data Science', 'Mobile Applications', 'Hardware & IoT'];

export default function Projects() {
  const [activeTab, setActiveTab] = useState('All Projects');
  const [activeProject, setActiveProject] = useState(null);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [modalTab, setModalTab] = useState('overview');
  const [ref, isVisible] = useReveal();

  const filteredProjects =
    activeTab === 'All Projects'
      ? projectData
      : projectData.filter((p) => p.category === activeTab || (p.categories && p.categories.includes(activeTab)));

  const openModal = (project) => {
    setActiveProject(project);
    setSelectedImageIdx(0);
    setModalTab('overview');
  };

  useEffect(() => {
    if (!activeProject) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      } else if (modalTab === 'gallery' && activeProject.images.length > 1) {
        if (e.key === 'ArrowLeft') {
          setSelectedImageIdx((prev) => (prev === 0 ? activeProject.images.length - 1 : prev - 1));
        } else if (e.key === 'ArrowRight') {
          setSelectedImageIdx((prev) => (prev === activeProject.images.length - 1 ? 0 : prev + 1));
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeProject, modalTab]);

  return (
    <section id="projects" className="relative max-w-6xl mx-auto px-6 py-20">
      <div className="neu-divider mb-16 opacity-70" />
      <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="neu-pill inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-mono theme-accent mb-4">
              <span>PORTFOLIO SHOWCASE</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold theme-text-main tracking-tight uppercase">
              Featured <span className="opacity-80">Projects</span>
            </h2>
            <p className="theme-text-muted mt-2 max-w-xl text-base">
              Production systems spanning full-stack legal software, AI safety analytics, smart IoT hardware, and mobile apps.
            </p>
          </div>

          <div className="neu-inset-sm flex flex-wrap gap-1.5 p-1.5 rounded-2xl self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  activeTab === cat
                    ? 'neu-pill theme-text-main font-bold'
                    : 'theme-text-muted hover:opacity-100 opacity-80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Spotlight Card */}
        {filteredProjects.map((project, index) => {
          const isFeaturedSpotlight = project.featured && activeTab === 'All Projects' && index === 0;

          if (isFeaturedSpotlight) {
            return (
              <div
                key={project.id}
                onClick={() => openModal(project)}
                className="group glass-card rounded-3xl overflow-hidden cursor-pointer mb-10 p-4 sm:p-5 grid lg:grid-cols-12 gap-6 items-stretch"
              >
                <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] rounded-2xl neu-inset-sm overflow-hidden">
                  <img
                    src={getAssetPath(project.thumbnail)}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="theme-cta inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold">
                      <IconSparkles className="w-3 h-3" />
                      <span>{project.badge}</span>
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#34080D]/85 dark:bg-[#0A0E14]/90 backdrop-blur-md text-[#F6EBAA] dark:text-[#34D399] text-[11px] font-mono font-semibold">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5 p-2 sm:p-4 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider theme-accent font-bold mb-1">
                      Flagship Recent Build
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold theme-text-main transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono theme-text-muted mt-1 mb-4">
                      {project.subtitle}
                    </p>
                    <p className="text-sm theme-text-soft leading-relaxed mb-5">
                      {project.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                      {project.highlights.map((h, i) => (
                        <div key={i} className="neu-inset-sm px-2.5 py-2 rounded-xl flex items-center gap-2 text-xs theme-text-soft">
                          <span className="theme-accent flex-shrink-0">
                            <IconCheck className="w-3.5 h-3.5" />
                          </span>
                          <span className="truncate">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="neu-divider opacity-60" />
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="neu-pill theme-text-soft text-[11px] font-mono px-2.5 py-1 rounded-lg font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 text-xs font-mono font-bold theme-accent group-hover:translate-x-1 transition-transform">
                        <span>Explore Architecture &amp; Gallery</span>
                        <IconArrowRight className="w-3.5 h-3.5" />
                      </div>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="neu-btn px-3 py-1.5 rounded-xl text-[11px] font-mono font-semibold theme-text-main inline-flex items-center gap-1.5"
                        >
                          <IconGitHub className="w-3.5 h-3.5 theme-accent" />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          return null;
        })}

        {/* Remaining Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects
            .filter((p, idx) => !(p.featured && activeTab === 'All Projects' && idx === 0))
            .map((project) => (
              <div
                key={project.id}
                onClick={() => openModal(project)}
                className="group glass-card rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-between p-4"
              >
                <div>
                  <div className="h-52 rounded-2xl overflow-hidden neu-inset-sm relative mb-5">
                    <img
                      src={getAssetPath(project.thumbnail)}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />

                    <div className="absolute top-3 left-3 bg-[#34080D]/85 dark:bg-[#0A0E14]/90 backdrop-blur-md text-[#F6EBAA] dark:text-[#34D399] text-[11px] font-mono px-3 py-1 rounded-lg font-semibold shadow-sm">
                      {project.category}
                    </div>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="theme-cta absolute top-3 right-3 text-[11px] font-mono px-2.5 py-1 rounded-lg inline-flex items-center gap-1 font-bold"
                      >
                        <span>Live Demo</span>
                        <IconArrowUpRight className="w-3 h-3" />
                      </a>
                    )}

                    {!project.liveUrl && project.documents?.length > 0 && (
                      <div className="absolute top-3 right-3 bg-[#34080D]/85 dark:bg-[#0A0E14]/90 backdrop-blur-md text-[#F6EBAA] dark:text-[#34D399] text-[10px] font-mono px-2.5 py-1 rounded-lg inline-flex items-center gap-1.5 font-medium shadow-sm">
                        <IconFileText className="w-3 h-3" />
                        <span>
                          {project.documents.length} Attachment{project.documents.length > 1 ? 's' : ''}
                        </span>
                      </div>
                    )}

                    {!project.liveUrl && project.badge && project.documents?.length === 0 && (
                      <div className="theme-cta absolute top-3 right-3 text-[10px] font-mono px-2.5 py-1 rounded-lg font-bold">
                        {project.badge}
                      </div>
                    )}

                    <div className="absolute inset-0 bg-[#2A060B]/65 dark:bg-[#0A0E14]/75 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="px-4 py-2 rounded-xl bg-[#F3E69A] dark:bg-[#34D399] text-[#4B0D14] dark:text-[#0A0E14] text-xs font-bold shadow-md inline-flex items-center gap-2">
                        <span>Explore Details</span>
                        <IconArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  <div className="px-2">
                    <h3 className="text-xl font-bold theme-text-main mb-1">
                      {project.title}
                    </h3>

                    <p className="text-xs font-mono theme-text-muted mb-3 font-medium">
                      {project.subtitle}
                    </p>
                    <p className="theme-text-soft text-sm leading-relaxed line-clamp-3 mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold theme-accent hover:underline"
                        >
                          <IconGlobe className="w-3.5 h-3.5" />
                          <span>Live Site</span>
                          <IconArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold theme-text-muted hover:underline"
                        >
                          <IconGitHub className="w-3.5 h-3.5 theme-accent" />
                          <span>GitHub</span>
                          <IconArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-2 pb-2 pt-3 mt-auto">
                  <div className="neu-divider mb-3.5 opacity-60" />
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 4).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="neu-pill theme-text-soft text-[11px] font-mono px-2.5 py-1 rounded-lg font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="neu-inset-sm theme-text-muted text-[11px] font-mono px-2.5 py-1 rounded-lg font-medium">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Interactive Neumorphic Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#260509]/75 dark:bg-[#000000]/80 p-4 sm:p-6 backdrop-blur-md animate-fade-in"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="glass-panel rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden theme-text-main"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 flex justify-between items-start gap-4">
              <div>
                <span className="text-xs font-mono theme-accent font-semibold uppercase tracking-wider">
                  {activeProject.category}
                </span>
                <h3 className="text-2xl font-bold theme-text-main mt-0.5">
                  {activeProject.title}
                </h3>
                <p className="text-xs theme-text-muted">{activeProject.subtitle}</p>
              </div>

              <div className="flex items-center space-x-2.5 flex-shrink-0">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-btn px-3.5 py-2 rounded-xl text-xs font-mono font-semibold theme-text-main inline-flex items-center gap-1.5"
                  >
                    <IconGitHub className="w-3.5 h-3.5 theme-accent" />
                    <span className="hidden sm:inline">GitHub</span>
                  </a>
                )}

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="theme-cta px-4 py-2 rounded-xl text-xs font-mono font-bold inline-flex items-center gap-1.5"
                  >
                    <span>Visit Live</span>
                    <IconArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}

                <button
                  onClick={() => setActiveProject(null)}
                  className="neu-btn theme-text-main w-9 h-9 rounded-full flex items-center justify-center focus:outline-none"
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="px-6 pb-3">
              <div className="neu-inset-sm inline-flex p-1.5 rounded-2xl gap-1.5">
                <button
                  onClick={() => setModalTab('overview')}
                  className={`py-2 px-4 rounded-xl text-xs font-mono font-semibold transition ${
                    modalTab === 'overview'
                      ? 'neu-pill theme-text-main font-bold'
                      : 'theme-text-muted hover:opacity-100 opacity-80'
                  }`}
                >
                  Overview &amp; Details
                </button>

                <button
                  onClick={() => setModalTab('gallery')}
                  className={`py-2 px-4 rounded-xl text-xs font-mono font-semibold transition flex items-center space-x-1.5 ${
                    modalTab === 'gallery'
                      ? 'neu-pill theme-text-main font-bold'
                      : 'theme-text-muted hover:opacity-100 opacity-80'
                  }`}
                >
                  <span>Gallery &amp; Visuals</span>
                  <span className="neu-inset-sm px-1.5 py-0.5 rounded text-[10px]">
                    {activeProject.images.length}
                  </span>
                </button>

                {activeProject.documents?.length > 0 && (
                  <button
                    onClick={() => setModalTab('docs')}
                    className={`py-2 px-4 rounded-xl text-xs font-mono font-semibold transition flex items-center space-x-1.5 ${
                      modalTab === 'docs'
                        ? 'neu-pill theme-text-main font-bold'
                        : 'theme-text-muted hover:opacity-100 opacity-80'
                    }`}
                  >
                    <span>Docs &amp; Schematics</span>
                    <span className="neu-inset-sm px-1.5 py-0.5 rounded text-[10px]">
                      {activeProject.documents.length}
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="neu-divider mx-6 opacity-50" />

            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {modalTab === 'overview' && (
                <div className="space-y-6">
                  {activeProject.liveUrl && (
                    <div className="p-4 rounded-2xl neu-inset-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <span className="neu-pill p-2.5 rounded-xl theme-accent">
                          <IconGlobe className="w-5 h-5" />
                        </span>
                        <div>
                          <h5 className="text-sm font-bold theme-text-main">Live Web Application</h5>
                          <p className="text-xs theme-text-muted font-mono break-all">
                            {activeProject.liveUrl}
                          </p>
                        </div>
                      </div>
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="theme-cta px-4 py-2 rounded-xl font-bold text-xs flex-shrink-0 inline-flex items-center gap-1.5"
                      >
                        <span>Launch App</span>
                        <IconArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}

                  <div className="neu-inset-sm rounded-2xl p-6 leading-relaxed">
                    <h4 className="text-xs uppercase font-mono font-bold tracking-wider theme-accent mb-3">
                      Project Architecture &amp; Description
                    </h4>
                    <p className="theme-text-soft text-sm whitespace-pre-line leading-relaxed">
                      {activeProject.detailedDescription}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase font-mono font-bold tracking-wider theme-text-muted mb-3">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="neu-pill theme-text-main text-xs px-3 py-1.5 rounded-xl font-mono font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {activeProject.images.length > 0 && (
                    <div
                      className="neu-inset-sm rounded-2xl overflow-hidden p-3 cursor-pointer transition"
                      onClick={() => setModalTab('gallery')}
                    >
                      <div className="text-xs font-mono theme-text-muted px-2 pb-2 flex justify-between items-center">
                        <span>Click to open gallery ({activeProject.images.length} views)</span>
                        <span className="theme-accent font-semibold">View Gallery &rarr;</span>
                      </div>
                      <img
                        src={getAssetPath(activeProject.images[0])}
                        alt={`${activeProject.title} preview`}
                        className="w-full max-h-72 object-contain rounded-xl bg-[#2A060B] dark:bg-[#0A0E14]"
                      />
                    </div>
                  )}
                </div>
              )}

              {modalTab === 'gallery' && (
                <div className="space-y-4">
                  <div className="relative neu-inset rounded-2xl overflow-hidden p-3 min-h-[350px] flex items-center justify-center">
                    {isVideoFile(activeProject.images[selectedImageIdx]) ? (
                      <video
                        key={activeProject.images[selectedImageIdx]}
                        src={getAssetPath(activeProject.images[selectedImageIdx])}
                        controls
                        playsInline
                        preload="metadata"
                        className="max-h-[480px] w-full max-w-4xl mx-auto rounded-xl shadow-sm bg-black"
                      />
                    ) : (
                      <img
                        src={getAssetPath(activeProject.images[selectedImageIdx])}
                        alt={`${activeProject.title} image view ${selectedImageIdx + 1}`}
                        className="max-h-[480px] w-auto object-contain mx-auto rounded-xl shadow-sm"
                      />
                    )}

                    {activeProject.images.length > 1 && (
                      <>
                        <button
                          onClick={() =>
                            setSelectedImageIdx((prev) =>
                              prev === 0 ? activeProject.images.length - 1 : prev - 1
                            )
                          }
                          className="neu-btn absolute left-4 theme-text-main w-10 h-10 rounded-full flex items-center justify-center"
                          aria-label="Previous media"
                        >
                          ‹
                        </button>
                        <button
                          onClick={() =>
                            setSelectedImageIdx((prev) =>
                              prev === activeProject.images.length - 1 ? 0 : prev + 1
                            )
                          }
                          className="neu-btn absolute right-4 theme-text-main w-10 h-10 rounded-full flex items-center justify-center"
                          aria-label="Next media"
                        >
                          ›
                        </button>
                      </>
                    )}

                    <div
                      className={`neu-pill absolute left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-mono theme-text-main ${
                        isVideoFile(activeProject.images[selectedImageIdx]) ? 'top-4' : 'bottom-4'
                      }`}
                    >
                      {isVideoFile(activeProject.images[selectedImageIdx]) ? 'Video' : 'Image'}{' '}
                      {selectedImageIdx + 1} of {activeProject.images.length}
                    </div>
                  </div>

                  <div className="flex gap-2.5 overflow-x-auto pb-2 px-1">
                    {activeProject.images.map((imgUrl, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImageIdx(idx)}
                        className={`flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden transition p-1 ${
                          selectedImageIdx === idx ? 'neu-pill ring-2 ring-[#F3E69A] dark:ring-[#34D399]' : 'neu-inset-sm opacity-70 hover:opacity-100'
                        }`}
                      >
                        {isVideoFile(imgUrl) ? (
                          <div className="w-full h-full rounded-lg bg-[#2A060B] dark:bg-[#0A0E14] flex flex-col items-center justify-center text-[10px] font-mono theme-accent gap-0.5">
                            <span className="text-sm leading-none">&#9654;</span>
                            <span>VIDEO</span>
                          </div>
                        ) : (
                          <img src={getAssetPath(imgUrl)} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover rounded-lg" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {modalTab === 'docs' && activeProject.documents && (
                <div className="space-y-4">
                  <h4 className="text-xs uppercase font-mono font-bold tracking-wider theme-accent mb-3">
                    Project Documentation &amp; Attachments
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {activeProject.documents.map((doc, dIdx) => (
                      <a
                        key={dIdx}
                        href={getAssetPath(doc.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="neu-btn flex items-center justify-between p-5 rounded-2xl group"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="neu-inset-sm p-2.5 rounded-xl theme-accent">
                            <IconFileText className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold theme-text-main">
                              {doc.name}
                            </div>
                            <div className="text-[11px] font-mono theme-text-muted">
                              {doc.type} File
                            </div>
                          </div>
                        </div>
                        <span className="neu-pill text-xs font-mono font-semibold theme-accent px-3 py-1.5 rounded-lg">
                          Download
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
