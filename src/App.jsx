import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import CodeInspector from './components/CodeInspector';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import ParticleBackground from './components/ParticleBackground';

function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased selection:bg-emerald-500/20 selection:text-emerald-900 bg-grid-pattern relative">
      
      {/* Interactive Canvas Particle / Constellation Grid Effect */}
      <ParticleBackground />

      <Navbar />
      <main className="relative z-10 pb-16">
        <Hero />
        <Education />
        <Experience />
        <Projects />
        <CodeInspector />
        <Skills />
        <Certifications />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200 bg-[#F1F5F9] py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-600">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-800">ADITYA SONAR</span>
            <span>&bull;</span>
            <span>Software Engineer Portfolio</span>
          </div>

          <div>
            &copy; {new Date().getFullYear()} Aditya Sonar. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;