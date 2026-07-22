import React from 'react';

export default function Hero() {
  const techPills = [
    "Flutter & Mobile Dev",
    "ESP32 & Smart IoT",
    "Android SDK & Java",
    "React & Web Platforms",
    "Python & ML Tools"
  ];

  return (
    <section id="about" className="relative max-w-6xl mx-auto px-6 pt-16 pb-16 md:pt-24 md:pb-24">
      <div className="max-w-4xl mx-auto space-y-6 text-center md:text-left">
        
        {/* Intro Tag */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-700 dark:bg-emerald-950/30 dark:border-emerald-800/60 dark:text-emerald-400">
          <span>SOFTWARE & SYSTEMS ENGINEER</span>
        </div>
 
        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          Hi, I'm <span className="text-emerald-600 dark:text-emerald-400">Aditya Sonar</span>
        </h1>
 
        {/* Subheadline */}
        <p className="text-xl sm:text-2xl text-slate-700 dark:text-slate-300 font-medium leading-snug max-w-3xl">
          Specializing in Interactive Mobile Applications, Smart IoT Systems & Web Platforms
        </p>
 
        {/* Body Description */}
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
          Information Technology graduate from Vidya Prasarak Mandal's Polytechnic (VPM), Thane. Experienced in bridging physical sensor hardware with Flutter mobile applications, geofenced Android assessment systems, and modern web platforms.
        </p>
 
        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 justify-center md:justify-start pt-2">
          {techPills.map((pill, idx) => (
            <span
              key={idx}
              className="bg-white border border-slate-200 text-slate-700 text-xs font-mono font-medium px-3.5 py-1.5 rounded-lg shadow-sm dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300"
            >
              {pill}
            </span>
          ))}
        </div>
 
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3.5 justify-center md:justify-start pt-4">
          <a
            href="#projects"
            className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition duration-200"
          >
            <span>View Projects</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
 
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold px-6 py-3 rounded-lg transition duration-200 shadow-sm dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-200 dark:border-slate-750"
          >
            <span>Let's Connect</span>
          </a>
 
          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            download="Aditya_Sonar_Resume.pdf"
            className="inline-flex items-center space-x-2 bg-white hover:bg-slate-50 text-slate-750 border border-slate-300 font-medium px-5 py-3 rounded-lg transition duration-200 text-sm shadow-sm dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-300 dark:border-slate-750"
          >
            <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Download Resume</span>
          </a>
        </div>
 
        {/* Highlights Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-8 border-t border-slate-200 dark:border-slate-800 mt-6">
          <div className="p-4 rounded-xl glass-card text-center md:text-left">
            <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">4+</div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">Featured Projects</div>
          </div>
          <div className="p-4 rounded-xl glass-card text-center md:text-left">
            <div className="text-2xl md:text-3xl font-bold text-emerald-600 dark:text-emerald-400">ESP32 & IoT</div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">Smart Hardware Integration</div>
          </div>
          <div className="col-span-2 sm:col-span-1 p-4 rounded-xl glass-card text-center md:text-left">
            <div className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-200">86.5%</div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">Diploma in IT (VPM Thane)</div>
          </div>
        </div>
 
      </div>
    </section>
  );
}