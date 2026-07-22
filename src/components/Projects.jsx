import React, { useState } from 'react';

// Helper to resolve public assets correctly on GitHub Pages and local dev
const getAssetPath = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const baseUrl = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';
  return baseUrl + encodeURI(cleanPath);
};

const projectData = [
  {
    id: "food-truck",
    category: "Web Platforms",
    categories: ["Web Platforms"],
    title: "Lajoie Food Truck Website",
    subtitle: "3D Claymation Scrollytelling Web Experience",
    description: "An immersive 3D web experience for Lajoie Artisan Food Truck in Mumbai, featuring interactive frame-by-frame scrollytelling, ambient bakery audio, preloader animations, and dynamic menu showcases.",
    detailedDescription: `Lajoie Food Truck is a boutique artisan bakery on wheels based in Mumbai, serving sourdough baguettes, fresh croissants, and specialty espresso coffee.

This project delivers a rich interactive 3D web experience featuring scroll-driven claymation frame animation, custom bakery ambient audio controls with Web Audio APIs, responsive preloader sequences, and dynamic product ordering workflows built with Vite and vanilla JS.`,
    tags: ["Vite", "JavaScript (ES6+)", "3D Scrollytelling", "HTML5 / CSS3", "Web Audio API"],
    liveUrl: "https://mystery6174.github.io/Food-truck-mumbai/",
    thumbnail: "foodtruck_thumb.png",
    images: [
      "foodtruck_thumb.png",
      "foodtruck_interior.png"
    ],
    documents: []
  },
  {
    id: "croshru",
    category: "Web Platforms",
    categories: ["Web Platforms"],
    title: "Croshru-stores",
    subtitle: "Full-Stack Crochet E-Commerce Platform",
    description: "A modern full-stack e-commerce solution for managing inventory, showcasing hand-crafted crochet products, and processing customer orders seamlessly.",
    detailedDescription: `Croshru-stores is a comprehensive e-commerce platform designed for selling artisan croshrets online.

It features a responsive dynamic user interface, streamlined catalog navigation, secure ordering mechanisms, and robust backend product catalog management capabilities.`,
    tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://croshru-store.vercel.app/",
    thumbnail: "croshru_thumb.png",
    images: [
      "croshru_thumb.png",
      "1-1.png", "1-2.png", "1-3.png", "1-4.png", "1-5.png", "1-6.png"
    ],
    documents: []
  },
  {
    id: "edusign",
    category: "Hardware & Mobile App",
    categories: ["Hardware & IoT", "Mobile Applications"],
    title: "EduSign Guardian Glove",
    subtitle: "Assistive IoT Hardware & Flutter Mobile Application",
    description: "An assistive smart glove combining ESP32 microcontrollers, flex sensors, and Flutter mobile application connectivity to convert sign language into real-time speech and digital text.",
    detailedDescription: `The EduSign Guardian Glove is an innovative dual IoT and mobile software ecosystem designed to assist speech- and hearing-impaired individuals.

Built using an ESP32 microcontroller, flex sensors, and accelerometers, the glove maps hand gestures into real-time digital text. This data is transmitted seamlessly to a custom cross-platform mobile companion application built using Flutter, providing an intuitive boundary-free communication experience.`,
    tags: ["ESP32", "Flutter", "Sensors", "IoT", "Bluetooth / Wireless", "Mobile App"],
    thumbnail: "edusign_logo.jpg",
    images: [
      "edusign_logo.jpg",
      "1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg",
      "7.jpg", "8.jpg", "9.jpg", "10.jpg", "11.jpg", "12.jpg",
      "13.jpg", "14.jpg", "15.jpg", "16.jpg"
    ],
    documents: [
      { name: "Project Report PDF", url: "edusign_report.pdf", type: "PDF" },
      { name: "Project Report DOCX", url: "Edusign report.docx", type: "DOCX" },
      { name: "Circuit Diagram Schema", url: "edusign_circuit.png", type: "IMAGE" }
    ]
  },
  {
    id: "location-quiz",
    category: "Mobile Applications",
    categories: ["Mobile Applications"],
    title: "Location-Based Quiz System",
    subtitle: "Native Android App with 2km Geofence Enforcement",
    description: "Android assessment application featuring live GPS location tracking and proximity boundary validation before unlocking dynamic quiz sets.",
    detailedDescription: `Developed natively for Android using Java and Gradle, this application implements strict geographic fencing constraints for secure quiz assessments.

The system interfaces with location services APIs to run a dynamic 2-kilometer proximity boundary validation before unlocking quiz question sets, storing student scores reliably using a local SQLite database architecture.`,
    tags: ["Android SDK", "Java", "Gradle", "SQLite", "GPS Location APIs"],
    thumbnail: "quiz_logo.png",
    images: [
      "quiz_dashboard.png",
      "quiz_paths.png",
      "quiz_question.png",
      "quiz_map.png",
      "quiz_logo.png"
    ],
    documents: [
      { name: "MAD Course Microproject PDF", url: "location-based quiz system report.pdf", type: "PDF" },
      { name: "MAD Course Microproject DOCX", url: "location-based quiz system report.docx", type: "DOCX" }
    ]
  }
];

const categories = ["All Projects", "Hardware & IoT", "Mobile Applications", "Web Platforms"];

export default function Projects() {
  const [activeTab, setActiveTab] = useState("All Projects");
  const [activeProject, setActiveProject] = useState(null);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [modalTab, setModalTab] = useState("overview");

  const filteredProjects = activeTab === "All Projects"
    ? projectData
    : projectData.filter(p => p.category === activeTab || (p.categories && p.categories.includes(activeTab)));

  const openModal = (project) => {
    setActiveProject(project);
    setSelectedImageIdx(0);
    setModalTab("overview");
  };

  return (
    <section id="projects" className="relative max-w-6xl mx-auto px-6 py-20 border-t border-slate-200 dark:border-slate-800">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-700 dark:bg-emerald-950/30 dark:border-emerald-800/60 dark:text-emerald-400 mb-3">
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Featured <span className="text-emerald-600 dark:text-emerald-400">Projects</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-xl text-base">
            Microprojects spanning smart IoT hardware, geofenced mobile apps, and live web applications.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm self-start md:self-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                activeTab === cat
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => openModal(project)}
            className="group glass-card rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Thumbnail Container */}
              <div className="h-52 overflow-hidden bg-slate-100 dark:bg-slate-900 relative border-b border-slate-100 dark:border-slate-800">
                <img
                  src={getAssetPath(project.thumbnail)}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />

                {/* Category Badge */}
                <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 text-emerald-700 dark:text-emerald-400 text-[11px] font-mono px-3 py-1 rounded-md font-semibold shadow-sm">
                  {project.category}
                </div>

                {/* Live Web URL Pill Badge */}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="absolute top-3 right-3 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-mono px-2.5 py-1 rounded-md flex items-center space-x-1.5 font-semibold transition-all shadow-sm"
                  >
                    <span>Live Demo ↗</span>
                  </a>
                )}

                {/* Document Count Pill */}
                {!project.liveUrl && project.documents?.length > 0 && (
                  <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-mono px-2.5 py-1 rounded-md flex items-center space-x-1 font-medium shadow-sm">
                    <span>📄 {project.documents.length} Attachment{project.documents.length > 1 ? 's' : ''}</span>
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold shadow-md flex items-center space-x-2">
                    <span>Explore Details</span>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Card Header & Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-1">
                  {project.title}
                </h3>
                
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-3 font-medium">
                  {project.subtitle}
                </p>
                <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed line-clamp-3 mb-4">
                  {project.description}
                </p>

                {/* Live Link Button inside card */}
                {project.liveUrl && (
                  <div className="mb-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center space-x-1.5 text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <span>🔗 Visit Live Site</span>
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Card Footer Tech Tags */}
            <div className="px-6 pb-6 pt-0 border-t border-slate-100 dark:border-slate-800 mt-auto">
              <div className="flex flex-wrap gap-1.5 pt-3">
                {project.tags.slice(0, 4).map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-mono px-2.5 py-1 rounded-md font-medium"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 4 && (
                  <span className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-[11px] font-mono px-2.5 py-1 rounded-md font-medium">
                    +{project.tags.length - 4}
                  </span>
                )}
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Interactive Detail Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 sm:p-6 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex justify-between items-start sticky top-0 z-20">
              <div>
                <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wider">{activeProject.category}</span>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-0.5">{activeProject.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{activeProject.subtitle}</p>
              </div>
              
              <div className="flex items-center space-x-3">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono font-semibold shadow-sm flex items-center space-x-1.5 transition"
                  >
                    <span>Visit Live Website</span>
                    <span>↗</span>
                  </a>
                )}

                <button
                  onClick={() => setActiveProject(null)}
                  className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 w-9 h-9 rounded-full flex items-center justify-center transition focus:outline-none"
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 px-6 bg-slate-50/50 dark:bg-slate-900/50">
              <button
                onClick={() => setModalTab('overview')}
                className={`py-3 px-4 text-xs font-mono font-semibold border-b-2 transition ${
                  modalTab === 'overview'
                    ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Overview & Details
              </button>
              
              <button
                onClick={() => setModalTab('gallery')}
                className={`py-3 px-4 text-xs font-mono font-semibold border-b-2 transition flex items-center space-x-1.5 ${
                  modalTab === 'gallery'
                    ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <span>Gallery & Screenshots</span>
                <span className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-1.5 py-0.5 rounded text-[10px]">{activeProject.images.length}</span>
              </button>

              {activeProject.documents?.length > 0 && (
                <button
                  onClick={() => setModalTab('docs')}
                  className={`py-3 px-4 text-xs font-mono font-semibold border-b-2 transition flex items-center space-x-1.5 ${
                    modalTab === 'docs'
                      ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <span>Docs & Schematics</span>
                  <span className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-350 dark:border-slate-700 px-1.5 py-0.5 rounded text-[10px]">{activeProject.documents.length}</span>
                </button>
              )}
            </div>

            {/* Modal Body Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-white dark:bg-slate-950">
              
              {/* Tab 1: Overview */}
              {modalTab === 'overview' && (
                <div className="space-y-6">

                  {activeProject.liveUrl && (
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">🌐</span>
                        <div>
                          <h5 className="text-sm font-bold text-slate-900 dark:text-white">Live Web Application</h5>
                          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">{activeProject.liveUrl}</p>
                        </div>
                      </div>
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition flex-shrink-0"
                      >
                        Launch Application ↗
                      </a>
                    </div>
                  )}

                  <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-6 leading-relaxed">
                    <h4 className="text-xs uppercase font-mono font-bold tracking-wider text-emerald-700 dark:text-emerald-400 mb-3">Project Description</h4>
                    <p className="text-slate-700 dark:text-slate-300 text-sm whitespace-pre-line leading-relaxed">
                      {activeProject.detailedDescription}
                    </p>
                  </div>

                  {/* Tech Stack Breakdown */}
                  <div>
                    <h4 className="text-xs uppercase font-mono font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tags.map((tag, idx) => (
                        <span key={idx} className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs px-3 py-1.5 rounded-lg font-mono font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Quick Preview Image Card */}
                  {activeProject.images.length > 0 && (
                    <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-900 p-2 cursor-pointer hover:border-emerald-500/50 transition" onClick={() => setModalTab('gallery')}>
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400 px-3 py-2 flex justify-between items-center">
                        <span>Click to view screenshot gallery ({activeProject.images.length} views)</span>
                        <span className="text-emerald-600 dark:text-emerald-400 hover:underline font-semibold">View Gallery &rarr;</span>
                      </div>
                      <img
                        src={getAssetPath(activeProject.images[0])}
                        alt={`${activeProject.title} preview`}
                        className="w-full max-h-64 object-contain rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Gallery */}
              {modalTab === 'gallery' && (
                <div className="space-y-4">
                  <div className="relative bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden p-2 min-h-[350px] flex items-center justify-center">
                    <img
                      src={getAssetPath(activeProject.images[selectedImageIdx])}
                      alt={`${activeProject.title} image view ${selectedImageIdx + 1}`}
                      className="max-h-[480px] w-auto object-contain mx-auto rounded-lg shadow-sm"
                    />

                    {activeProject.images.length > 1 && (
                      <>
                        <button
                          onClick={() => setSelectedImageIdx(prev => (prev === 0 ? activeProject.images.length - 1 : prev - 1))}
                          className="absolute left-4 bg-white/90 dark:bg-slate-800/90 hover:bg-emerald-600 hover:text-white text-slate-800 dark:text-slate-200 p-3 rounded-full border border-slate-200 dark:border-slate-700 transition shadow"
                          aria-label="Previous image"
                        >
                          ‹
                        </button>
                        <button
                          onClick={() => setSelectedImageIdx(prev => (prev === activeProject.images.length - 1 ? 0 : prev + 1))}
                          className="absolute right-4 bg-white/90 dark:bg-slate-800/90 hover:bg-emerald-600 hover:text-white text-slate-800 dark:text-slate-200 p-3 rounded-full border border-slate-200 dark:border-slate-700 transition shadow"
                          aria-label="Next image"
                        >
                          ›
                        </button>
                      </>
                    )}

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 dark:bg-slate-800/90 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-750 dark:text-slate-300 shadow-sm">
                      Image {selectedImageIdx + 1} of {activeProject.images.length}
                    </div>
                  </div>

                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
                    {activeProject.images.map((imgUrl, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImageIdx(idx)}
                        className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition ${
                          selectedImageIdx === idx ? 'border-emerald-600 ring-2 ring-emerald-600/30' : 'border-slate-200 dark:border-slate-800 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={getAssetPath(imgUrl)} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Documents */}
              {modalTab === 'docs' && activeProject.documents && (
                <div className="space-y-4">
                  <h4 className="text-xs uppercase font-mono font-bold tracking-wider text-emerald-700 dark:text-emerald-400 mb-3">
                    Project Documentation & Attachments
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {activeProject.documents.map((doc, dIdx) => (
                      <a
                        key={dIdx}
                        href={getAssetPath(doc.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="flex items-center justify-between p-5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 rounded-xl group transition"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="p-2.5 rounded-lg bg-white dark:bg-slate-850 text-emerald-600 dark:text-emerald-400 text-xl font-bold border border-slate-200 dark:border-slate-700 shadow-sm">
                            📄
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-450 transition">
                              {doc.name}
                            </div>
                            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                              {doc.type} File
                            </div>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800/60 group-hover:bg-emerald-600 group-hover:text-white transition">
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