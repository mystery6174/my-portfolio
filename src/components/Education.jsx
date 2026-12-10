import { useReveal } from '../hooks/useReveal';
import { IconAward, IconCalendar, IconMapPin, IconChart } from './Icons';

const educationData = [
  {
    institution: 'K.C. College of Engineering & Management Studies & Research (KCCEMSR)',
    location: 'Thane, Maharashtra',
    degree: 'Bachelor of Engineering (B.E.) in Information Technology',
    duration: '2026 - 2029',
    status: 'In Progress',
    overallGrade: 'Direct Second Year · 4th Semester',
    details:
      'Currently pursuing Bachelor of Engineering in Information Technology (Direct Second Year, 4th Semester), building full-stack software systems, mobile applications, and applied engineering projects.',
    semesters: [],
  },
  {
    institution: "Vidya Prasarak Mandal's Polytechnic (VPM)",
    location: 'Thane, Maharashtra',
    degree: 'Diploma in Information Technology',
    duration: '2023 - 2026',
    status: 'First Class with Distinction',
    overallGrade: '87% Final Year',
    details:
      'Specialized in core information technology, mobile software development, IoT hardware integration, database management, and modern web applications.',
    semesters: [
      { sem: 'Sem 1', score: '69.00%', pct: 69 },
      { sem: 'Sem 2', score: '76.71%', pct: 76.7 },
      { sem: 'Sem 3', score: '79.00%', pct: 79 },
      { sem: 'Sem 4', score: '82.00%', pct: 82 },
      { sem: 'Sem 5', score: '87.00%', pct: 87 },
      { sem: 'Sem 6', score: '86.00%', pct: 86 },
    ],
  },
  {
    institution: "People's Education Society English Medium School",
    location: 'Thane, Maharashtra',
    degree: 'Secondary School Certificate (10th Standard)',
    duration: '2013 - 2023',
    status: 'First Class',
    overallGrade: '76.8%',
    details:
      'Completed secondary education with strong analytical foundations in mathematics, science, and computer fundamentals.',
    semesters: [],
  },
];

export default function Education() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="education" className="relative max-w-6xl mx-auto px-6 py-20">
      <div className="neu-divider mb-16 opacity-70" />
      <div ref={ref} className={`max-w-5xl mx-auto reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="neu-pill inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-mono theme-accent mb-4">
          <span>ACADEMIC RECORD</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold theme-text-main tracking-tight mb-12 uppercase">
          Education &amp; <span className="opacity-80">Qualifications</span>
        </h2>

        <div className="relative ml-4 pl-8 space-y-10">
          <div className="absolute left-0 top-2 bottom-2 w-1 rounded-full neu-inset-sm" />
          {educationData.map((edu, index) => (
            <div key={index} className="relative group">
              <div className="neu-pill absolute -left-[41px] top-2 w-5 h-5 rounded-full flex items-center justify-center">
                <span className="w-2 h-2 rounded-full theme-dot" />
              </div>

              <div className="glass-card rounded-3xl p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="neu-inset-sm text-xs font-mono font-semibold theme-accent px-3 py-1 rounded-xl">
                        {edu.status}
                      </span>
                      <span className="neu-pill inline-flex items-center gap-1.5 text-xs font-mono font-bold theme-text-main px-3 py-1 rounded-xl">
                        <IconAward className="w-3.5 h-3.5 theme-accent" />
                        <span>{edu.overallGrade}</span>
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold theme-text-main">
                      {edu.institution}
                    </h3>
                    <p className="text-sm font-semibold theme-text-soft mt-1">
                      {edu.degree}
                    </p>
                  </div>

                  <div className="sm:text-right flex-shrink-0 space-y-2">
                    <span className="neu-pill inline-flex items-center gap-1.5 text-xs font-mono theme-text-soft px-3.5 py-1.5 rounded-full font-medium">
                      <IconCalendar className="w-3.5 h-3.5 theme-accent" />
                      <span>{edu.duration}</span>
                    </span>
                    <p className="flex items-center sm:justify-end gap-1.5 text-xs theme-text-muted font-mono">
                      <IconMapPin className="w-3.5 h-3.5" />
                      <span>{edu.location}</span>
                    </p>
                  </div>
                </div>

                <div className="neu-divider my-4 opacity-60" />

                <p className="theme-text-soft text-sm leading-relaxed">
                  {edu.details}
                </p>

                {edu.semesters.length > 0 && (
                  <div className="mt-6 pt-5">
                    <div className="neu-divider mb-5 opacity-60" />
                    <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
                      <span className="text-xs font-mono font-semibold theme-text-muted uppercase tracking-wider">
                        Semester Progression
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono theme-accent font-semibold">
                        <IconChart className="w-3.5 h-3.5" />
                        <span>Upward Trajectory (69% &rarr; 87%)</span>
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                      {edu.semesters.map((s, sIdx) => (
                        <div key={sIdx} className="neu-inset-sm p-3 rounded-2xl">
                          <div className="text-[11px] font-mono theme-text-muted">
                            {s.sem}
                          </div>
                          <div className="text-sm font-bold theme-text-main font-mono mt-1">
                            {s.score}
                          </div>
                          <div className="w-full h-1.5 rounded-full neu-inset-sm mt-2 overflow-hidden">
                            <div
                              className="h-full rounded-full theme-progress"
                              style={{ width: `${s.pct}%` }}
                            />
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
