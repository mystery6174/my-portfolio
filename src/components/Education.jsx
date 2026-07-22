import React from 'react';

const educationData = [
  {
    institution: "Vidya Prasarak Mandal's Polytechnic (VPM)",
    location: "Thane, Maharashtra",
    degree: "Diploma in Information Technology",
    duration: "Completed",
    status: "First Class with Distinction",
    overallGrade: "86.5% Final Year (Aggregate 79.95%)",
    details: "Specialized in core information technology, mobile software development, IoT hardware integration, database management, and web applications.",
    semesters: [
      { sem: "Sem 1", score: "69.00%" },
      { sem: "Sem 2", score: "76.71%" },
      { sem: "Sem 3", score: "79.00%" },
      { sem: "Sem 4", score: "82.00%" },
      { sem: "Sem 5", score: "87.00%" },
      { sem: "Sem 6", score: "86.00%" }
    ]
  },
  {
    institution: "People's Education Society English Medium School",
    location: "Thane, Maharashtra",
    degree: "Secondary School Certificate (10th Standard)",
    duration: "Completed",
    status: "First Class",
    overallGrade: "78.00%",
    details: "Completed secondary education with strong analytical foundations in mathematics, science, and computer fundamentals.",
    semesters: []
  }
];

export default function Education() {
  return (
    <section id="education" className="relative max-w-6xl mx-auto px-6 py-20 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-4xl mx-auto">
        
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-700 dark:bg-emerald-950/30 dark:border-emerald-800/60 dark:text-emerald-400 mb-3">
          <span>ACADEMIC RECORD</span>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-12">
          Education & <span className="text-emerald-600 dark:text-emerald-400">Qualifications</span>
        </h2>

        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 pl-8 space-y-10">
          {educationData.map((edu, index) => (
            <div key={index} className="relative group">
              
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-white dark:bg-slate-950 border-2 border-emerald-600 flex items-center justify-center shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400"></span>
              </div>

              {/* Education Card */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition duration-200">
                
                {/* Header & Meta */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 px-2.5 py-1 rounded-md">
                        {edu.status}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-md">
                        🏆 {edu.overallGrade}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                      {edu.institution}
                    </h3>
                    <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
                      {edu.degree}
                    </p>
                  </div>
                  
                  <div className="sm:text-right flex-shrink-0">
                    <span className="inline-block text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3.5 py-1.5 rounded-full font-medium">
                      📅 {edu.duration}
                    </span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-mono">📍 {edu.location}</p>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-4 mt-2">
                  {edu.details}
                </p>

                {/* Semester Score Breakdown Pills */}
                {edu.semesters && edu.semesters.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        Semester Score Breakdown
                      </span>
                      <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-medium">
                        📈 Upward Growth (69% → 87%)
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                      {edu.semesters.map((s, sIdx) => (
                        <div
                          key={sIdx}
                          className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl text-center"
                        >
                          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            {s.sem}
                          </div>
                          <div className="text-sm font-bold text-slate-900 dark:text-white font-mono mt-0.5">
                            {s.score}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}