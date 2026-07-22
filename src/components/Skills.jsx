import React from 'react';

const skillCategories = [
  {
    category: "Programming & Fundamentals",
    icon: "⚡",
    skills: ["Java", "Python", "JavaScript (ES6+)", "HTML5 / CSS3", "C / C++ Basics"]
  },
  {
    category: "Frameworks & Mobile SDKs",
    icon: "📱",
    skills: ["Android SDK", "Flutter", "React.js", "Tailwind CSS", "Streamlit", "Scikit-Learn"]
  },
  {
    category: "Hardware & Database Systems",
    icon: "🛠️",
    skills: ["ESP32 Microcontroller", "Flex & Motion Sensors", "Git & GitHub", "Gradle", "Firebase", "SQLite", "MongoDB"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="relative max-w-6xl mx-auto px-6 py-20 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-4xl mx-auto">
        
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-700 dark:bg-emerald-950/30 dark:border-emerald-800/60 dark:text-emerald-400 mb-3">
          <span>TECHNICAL COMPETENCIES</span>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
          Technical <span className="text-emerald-600 dark:text-emerald-400">Toolkit</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-base max-w-xl mb-10">
          Core programming languages, mobile frameworks, hardware microcontrollers, and database systems I work with.
        </p>

        <div className="space-y-6">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition duration-200"
            >
              <div className="flex items-center space-x-3 mb-6">
                <span className="text-2xl p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  {cat.icon}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-wide">
                    {cat.category}
                  </h3>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {cat.skills.length} Competencies
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 text-slate-800 dark:text-slate-200 text-xs font-mono px-4 py-2.5 rounded-xl transition duration-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-450"></span>
                    <span className="font-medium">{skill}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}