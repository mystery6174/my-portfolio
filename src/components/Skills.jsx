import { useReveal } from '../hooks/useReveal';
import { IconCode, IconSmartphone, IconCpu, IconDatabase } from './Icons';

const skillCategories = [
  {
    category: 'Backend, APIs & Languages',
    subtitle: 'Server logic, authentication & core fundamentals',
    icon: IconCode,
    skills: ['Python', 'Flask & REST APIs', 'Java', 'SQL', 'JavaScript (ES6+)', 'JWT Auth & RBAC', 'HTML5 / CSS3'],
  },
  {
    category: 'Web & Mobile Engineering',
    subtitle: 'Responsive interfaces & native/hybrid apps',
    icon: IconSmartphone,
    skills: ['React.js', 'AngularJS', 'Tailwind CSS', 'Flutter', 'Android Studio & SDK', 'Gradle', 'Capacitor'],
  },
  {
    category: 'Data Science, ML & Databases',
    subtitle: 'Relational schemas, ML & analytics pipelines',
    icon: IconDatabase,
    skills: ['PostgreSQL', 'SQLite', 'Random Forest', 'K-Means & K-Medoids', 'Streamlit', 'Data Warehousing (DWM)', 'MongoDB'],
  },
  {
    category: 'Embedded & Smart IoT',
    subtitle: 'Sensor telemetry & wireless hardware bridges',
    icon: IconCpu,
    skills: ['ESP32 Microcontroller', 'Flex & Motion Sensors', 'Bluetooth Serial (SPP)', 'GPS Location APIs', 'Hardware Prototyping'],
  },
];

export default function Skills() {
  const [ref, isVisible] = useReveal();

  return (
    <section id="skills" className="relative max-w-6xl mx-auto px-6 py-20">
      <div className="neu-divider mb-16 opacity-70" />
      <div ref={ref} className={`max-w-5xl mx-auto reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="neu-pill inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-mono theme-accent mb-4">
          <span>TECHNICAL COMPETENCIES</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold theme-text-main tracking-tight mb-4 uppercase">
          Technical <span className="opacity-80">Toolkit</span>
        </h2>
        <p className="theme-text-muted text-base max-w-xl mb-10">
          Languages, full-stack frameworks, machine learning pipelines, databases, and embedded hardware ecosystems I build with.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div key={idx} className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3.5">
                      <span className="neu-inset-sm p-3 rounded-2xl">
                        <Icon className="w-5 h-5 theme-accent" />
                      </span>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold theme-text-main">
                          {cat.category}
                        </h3>
                        <p className="text-xs theme-text-muted mt-0.5">
                          {cat.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="neu-inset-sm text-[11px] font-mono px-2.5 py-1 rounded-lg theme-text-muted">
                      {cat.skills.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {cat.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="neu-pill inline-flex items-center gap-2 theme-text-soft text-xs font-mono px-3.5 py-2 rounded-xl"
                      >
                        <span className="w-1.5 h-1.5 rounded-full theme-dot" />
                        <span className="font-medium">{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
