import React, { useState } from 'react';

// Helper to resolve public assets correctly on GitHub Pages and local dev
const getAssetPath = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const baseUrl = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';
  return baseUrl + encodeURI(cleanPath);
};

const achievements = [
  {
    title: "Diploma in Information Technology (Distinction)",
    issuer: "Vidya Prasarak Mandal's Polytechnic (VPM), Thane",
    year: "Completed",
    badge: "First Class Distinction",
    description: "Awarded Distinction for outstanding performance in Information Technology coursework with an 86.5% score in the final year and 79.95% overall aggregate."
  },
  {
    title: "VES Technothon 2026 Finalist",
    issuer: "VES Polytechnic, Chembur & VESP Alumni Association",
    year: "March 2026",
    badge: "State Hackathon Finalist",
    description: "Honored as a finalist in the 24-Hour State-Level Hackathon (exclusively for Diploma Engineers) for developing solutions under team 'BedRest Bandits'.",
    image: "Technathon_Grand_Finals.jpeg"
  },
  {
    title: "Smart India Hackathon 2025 Grand Finalist",
    issuer: "Ministry of Education (MoE's Innovation Cell) & AICTE",
    year: "Dec 2025",
    badge: "National Grand Finale",
    description: "Represented VPM's Polytechnic on a national stage as a Grand Finalist in the SIH 2025 Software Edition in Gujarat under Team 'CodifyCrewzz'.",
    image: "SIH_Grandfinals.jpeg"
  },
  {
    title: "Data Analyst Internship Completion",
    issuer: "Quality Software Technologies, Thane",
    year: "Sept 2025",
    badge: "Data Analytics Intern",
    description: "Successfully completed a three-month professional internship as a Data Analyst Intern. Gained hands-on experience in data extraction, processing, web scraping, and database analytics.",
    image: "Internship.jpeg"
  },
  {
    title: "3rd Prize in Internal Smart India Hackathon",
    issuer: "VPM's Polytechnic, Thane & Institution Innovation Council",
    year: "Sept 2025",
    badge: "Hackathon 3rd Prize",
    description: "Awarded the 3rd Prize in the internal hackathon challenge as part of Team 'Codifycrewzz' for building software solutions, securing qualification to the national level.",
    image: "Internal_hackathon.jpeg"
  },
  {
    title: "Maharashtra State Certificate in Information Technology (MS-CIT)",
    issuer: "MSBTE & MKCL (Government of Maharashtra)",
    year: "Oct 2023",
    badge: "94% Score Certification",
    description: "Completed the official state IT certification course with an outstanding score of 94% (94/100 marks), covering office systems, databases, and IT fundamentals.",
    image: "MSCIT.jpeg"
  },
  {
    title: "EduSign Guardian Glove IoT Microproject",
    issuer: "State Board Technical Microproject Showcase",
    year: "Engineering Showcase",
    badge: "IoT & Mobile Hardware",
    description: "Designed and engineered an assistive smart glove mapping flex sensor gestures via ESP32 microcontrollers to a custom Flutter mobile companion app."
  },
  {
    title: "Geofenced Assessment System Documentation",
    issuer: "Mobile Application Development (MAD) Microproject",
    year: "Course Microproject",
    badge: "Android SDK & Security",
    description: "Developed a native Android app in Java/SQLite implementing dynamic 2km GPS geofencing constraints for secure assessment delivery."
  },
  {
    title: "Croshru Full-Stack E-Commerce Paper",
    issuer: "Web Applications Engineering",
    year: "Research & Development",
    badge: "Full-Stack Web Architecture",
    description: "Author of comprehensive research and architectural paper detailing catalog inventory management, shopping carts, and responsive UI deployment."
  }
];

export default function Certifications() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="certifications" className="relative max-w-6xl mx-auto px-6 py-20 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-700 dark:bg-emerald-950/30 dark:border-emerald-800/60 dark:text-emerald-400 mb-3">
          <span>HONORS & CREDENTIALS</span>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
          Achievements & <span className="text-emerald-600 dark:text-emerald-400">Certifications</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-base max-w-xl mb-10">
          Academic recognitions, national/state hackathon awards, professional internships, and engineering documentation.
        </p>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              onClick={() => item.image && setActiveCert(item)}
              className={`glass-card rounded-2xl p-6 border border-slate-200 dark:border-slate-800 transition duration-200 flex flex-col justify-between ${
                item.image ? 'cursor-pointer hover:border-emerald-500/50 hover:shadow-sm' : ''
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 px-2.5 py-1 rounded-md">
                    {item.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {item.year}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400 mb-3">
                  📍 {item.issuer}
                </p>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.image && (
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex justify-between items-center">
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <span>👁️</span> Click to view certificate
                  </span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveCert(item);
                    }}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-750 dark:bg-emerald-950/30 dark:hover:bg-emerald-900/40 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50 transition duration-150"
                  >
                    View
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>

      {/* Certificate Lightbox Modal */}
      {activeCert && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 sm:p-6 backdrop-blur-md animate-fade-in"
          onClick={() => setActiveCert(null)}
        >
          <div 
            className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-3xl w-full flex flex-col shadow-2xl overflow-hidden text-slate-900 dark:text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex justify-between items-center">
              <div>
                <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wider">{activeCert.badge}</span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">{activeCert.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Issued by {activeCert.issuer} &bull; {activeCert.year}</p>
              </div>
              <button
                onClick={() => setActiveCert(null)}
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-200 dark:bg-slate-850 hover:bg-slate-300 w-9 h-9 rounded-full flex items-center justify-center transition focus:outline-none"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 bg-slate-100 dark:bg-slate-900/40 flex items-center justify-center max-h-[70vh] overflow-y-auto">
              <img
                src={getAssetPath(activeCert.image)}
                alt={activeCert.title}
                className="max-h-[60vh] w-auto object-contain rounded-lg shadow-md border border-slate-200 dark:border-slate-800"
              />
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
              <a
                href={getAssetPath(activeCert.image)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition flex items-center space-x-1"
              >
                <span>Open in New Tab ↗</span>
              </a>
              <button
                onClick={() => setActiveCert(null)}
                className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
