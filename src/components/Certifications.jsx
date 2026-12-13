import { useState, useEffect } from 'react';
import { useReveal } from '../hooks/useReveal';
import { IconArrowUpRight, IconAward, IconEye, IconMapPin } from './Icons';

const getAssetPath = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const baseUrl = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + '/';
  return baseUrl + encodeURI(cleanPath);
};

const hackathonMoments = [
  {
    title: 'Smart India Hackathon 2025 Grand Finals',
    subtitle: "Team CodifyCrewzz · National Software Edition, Gujarat",
    image: 'SIH_Grandfinals.jpeg',
    tag: 'NATIONAL FINALE',
  },
  {
    title: 'VES Technothon 2026 State Finals',
    subtitle: "24-Hour Diploma Engineering Hackathon · Team BedRest Bandits",
    image: 'Technathon_Grand_Finals.jpeg',
    tag: '24H HACKATHON',
  },
  {
    title: 'Internal SIH 3rd Prize Podium',
    subtitle: "VPM's Polytechnic · National Qualifier",
    image: 'Internal_hackathon.jpeg',
    tag: '3RD PRIZE',
  },
  {
    title: 'Data Analyst Internship Milestone',
    subtitle: 'Quality Software Technologies · Thane',
    image: 'Internship.jpeg',
    tag: 'INDUSTRY',
  },
];

const achievements = [
  {
    title: 'Deloitte Technology Job Simulation',
    issuer: 'Deloitte (Issued by Forage)',
    year: 'Dec 2026',
    badge: 'Technology Simulation',
    description:
      'Completed practical industry tasks in Coding and Development as part of the Deloitte Technology Job Simulation on Forage.',
    image: 'cert_deloitte_tech.svg',
  },
  {
    title: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Deloitte (Issued by Forage)',
    year: 'Dec 2026',
    badge: 'Data Analytics Simulation',
    description:
      'Completed practical industry tasks in Data analysis and Forensic technology as part of the Deloitte Data Analytics Job Simulation on Forage.',
    image: 'cert_deloitte_data.svg',
  },
  {
    title: 'Deloitte Cyber Job Simulation',
    issuer: 'Deloitte (Issued by Forage)',
    year: 'Dec 2026',
    badge: 'Cyber Security Simulation',
    description:
      'Completed practical industry tasks in Cyber security as part of the Deloitte Cyber Job Simulation on Forage.',
    image: 'cert_deloitte_cyber.svg',
  },
  {
    title: 'WhyCode.4u Hackathon Participation',
    issuer: 'Why Code (via Unstop) • KC College of Engineering, Thane',
    year: '2026',
    badge: 'Hackathon Participant',
    description:
      'Represented KC College of Engineering, Thane in the WhyCode.4u Hackathon organised by Why Code on Unstop.',
    image: 'cert_whycode.svg',
  },
  {
    title: 'VES Technothon 2026 Finalist',
    issuer: 'VES Polytechnic, Chembur & VESP Alumni Association',
    year: 'March 2026',
    badge: 'State Hackathon Finalist',
    description:
      "Honored as a finalist in the 24-Hour State-Level Hackathon (exclusively for Diploma Engineers) for developing solutions under team 'BedRest Bandits'.",
    image: 'Technathon_Grand_Finals.jpeg',
  },
  {
    title: 'Smart India Hackathon 2025 Grand Finalist',
    issuer: "Ministry of Education (MoE's Innovation Cell) & AICTE",
    year: 'Dec 2025',
    badge: 'National Grand Finale',
    description:
      "Represented VPM's Polytechnic on a national stage as a Grand Finalist in the SIH 2025 Software Edition in Gujarat under Team 'CodifyCrewzz'.",
    image: 'SIH_Grandfinals.jpeg',
  },
  {
    title: 'Data Analyst Internship Completion',
    issuer: 'Quality Software Technologies, Thane',
    year: 'Sept 2025',
    badge: 'Data Analytics Intern',
    description:
      'Successfully completed a three-month professional internship as a Data Analyst Intern. Gained hands-on experience in data extraction, processing, web scraping, and database analytics.',
    image: 'Internship.jpeg',
  },
  {
    title: '3rd Prize in Internal Smart India Hackathon',
    issuer: "VPM's Polytechnic, Thane & Institution Innovation Council",
    year: 'Sept 2025',
    badge: 'Hackathon 3rd Prize',
    description:
      "Awarded the 3rd Prize in the internal hackathon challenge as part of Team 'Codifycrewzz' for building software solutions, securing qualification to the national level.",
    image: 'Internal_hackathon.jpeg',
  },
  {
    title: 'Maharashtra State Certificate in Information Technology (MS-CIT)',
    issuer: 'MSBTE & MKCL (Government of Maharashtra)',
    year: 'Oct 2023',
    badge: '94% Score Certification',
    description:
      'Completed the official state IT certification course with an outstanding score of 94% (94/100 marks), covering office systems, databases, and IT fundamentals.',
    image: 'MSCIT.jpeg',
  },
];

export default function Certifications() {
  const [activeCert, setActiveCert] = useState(null);
  const [ref, isVisible] = useReveal();

  useEffect(() => {
    if (!activeCert) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeCert]);

  return (
    <section id="certifications" className="relative max-w-6xl mx-auto px-6 py-20">
      <div className="neu-divider mb-16 opacity-70" />
      <div ref={ref} className={`max-w-5xl mx-auto reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="neu-pill inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-mono theme-accent mb-4">
          <span>HONORS &amp; CREDENTIALS</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold theme-text-main tracking-tight mb-4 uppercase">
          Achievements &amp; <span className="opacity-80">Certifications</span>
        </h2>
        <p className="theme-text-muted text-base max-w-xl mb-10">
          Verified industry job simulations, national and state hackathon awards, internships, and technical certifications.
        </p>

        {/* Hackathon & Field Highlights Strip */}
        <div className="glass-panel rounded-3xl p-5 sm:p-6 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider theme-accent font-bold">
                Hackathon Journey &amp; Milestones
              </span>
              <h3 className="text-lg font-bold theme-text-main">
                On-Ground Finals &amp; Industry Recognition
              </h3>
            </div>
            <span className="neu-inset-sm px-3 py-1 rounded-full text-[11px] font-mono theme-text-muted">
              Click any photo to inspect
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {hackathonMoments.map((m, idx) => (
              <button
                key={idx}
                onClick={() =>
                  setActiveCert({
                    title: m.title,
                    issuer: m.subtitle,
                    year: m.tag,
                    badge: m.tag,
                    image: m.image,
                  })
                }
                className="group text-left neu-inset-sm rounded-2xl p-2 transition hover:scale-[1.01]"
              >
                <div className="relative h-28 sm:h-32 rounded-xl overflow-hidden mb-2.5">
                  <img
                    src={getAssetPath(m.image)}
                    alt={m.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="theme-cta absolute top-2 left-2 px-2 py-0.5 rounded-md text-[9px] font-mono font-bold">
                    {m.tag}
                  </span>
                </div>
                <div className="px-1 pb-1">
                  <div className="text-xs font-bold theme-text-main truncate">{m.title}</div>
                  <div className="text-[10px] font-mono theme-text-muted truncate mt-0.5">
                    {m.subtitle}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              onClick={() => item.image && setActiveCert(item)}
              className="group glass-card rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer p-3.5"
            >
              <div>
                {item.image && (
                  <div className="relative h-44 rounded-2xl neu-inset-sm overflow-hidden mb-4">
                    <img
                      src={getAssetPath(item.image)}
                      alt={item.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-[#2A060B]/60 dark:bg-[#0A0E14]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                      <span className="px-3.5 py-1.5 rounded-xl bg-[#F3E69A] dark:bg-[#34D399] text-[#4B0D14] dark:text-[#0A0E14] text-xs font-bold inline-flex items-center gap-1.5 shadow-md">
                        <IconEye className="w-3.5 h-3.5" />
                        <span>Inspect Certificate</span>
                      </span>
                    </div>
                  </div>
                )}

                <div className="px-1.5">
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <span className="neu-inset-sm inline-flex items-center gap-1 text-[11px] font-mono font-semibold theme-accent px-2.5 py-1 rounded-lg">
                      <IconAward className="w-3 h-3" />
                      <span>{item.badge}</span>
                    </span>
                    <span className="text-[11px] font-mono theme-text-muted flex-shrink-0 pt-1">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="text-base font-bold theme-text-main mb-1.5">
                    {item.title}
                  </h3>
                  <p className="flex items-start gap-1.5 text-[11px] font-mono theme-accent mb-2.5">
                    <IconMapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                    <span>{item.issuer}</span>
                  </p>
                  <p className="theme-text-soft text-xs leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>

              {item.image && (
                <div className="mt-4 pt-3 px-1.5 flex justify-between items-center">
                  <span className="text-[11px] font-mono theme-text-muted inline-flex items-center gap-1.5">
                    <IconEye className="w-3.5 h-3.5 theme-accent" />
                    <span>Verified Credential</span>
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveCert(item);
                    }}
                    className="neu-btn text-[11px] font-semibold px-3 py-1.5 rounded-xl theme-accent"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#260509]/75 dark:bg-[#000000]/80 p-4 sm:p-6 backdrop-blur-md animate-fade-in"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="glass-panel rounded-3xl max-w-3xl w-full flex flex-col overflow-hidden theme-text-main p-5 sm:p-6 gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center gap-4">
              <div>
                <span className="text-xs font-mono theme-accent font-semibold uppercase tracking-wider">
                  {activeCert.badge}
                </span>
                <h3 className="text-xl font-bold theme-text-main mt-0.5">{activeCert.title}</h3>
                <p className="text-xs theme-text-muted">
                  {activeCert.issuer} &bull; {activeCert.year}
                </p>
              </div>
              <button
                onClick={() => setActiveCert(null)}
                className="neu-btn theme-text-main w-9 h-9 rounded-full flex items-center justify-center focus:outline-none flex-shrink-0"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <div className="neu-inset p-4 rounded-2xl flex items-center justify-center max-h-[68vh] overflow-y-auto">
              <img
                src={getAssetPath(activeCert.image)}
                alt={activeCert.title}
                className="max-h-[58vh] w-auto object-contain rounded-xl shadow-md"
              />
            </div>

            <div className="flex justify-end gap-3">
              <a
                href={getAssetPath(activeCert.image)}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-cta px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span>Open in New Tab</span>
                <IconArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => setActiveCert(null)}
                className="neu-btn px-4 py-2 rounded-xl theme-text-soft text-xs font-semibold"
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
