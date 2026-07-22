import React from 'react';

const achievements = [
  {
    title: "Diploma in Information Technology (Distinction)",
    issuer: "Vidya Prasarak Mandal's Polytechnic (VPM), Thane",
    year: "Completed",
    badge: "First Class Distinction",
    description: "Awarded Distinction for outstanding performance in Information Technology coursework with an 86.5% score in the final year and 79.95% overall aggregate."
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
          Academic recognitions, technical microproject awards, and engineering documentation.
        </p>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition duration-200 flex flex-col justify-between"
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
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
