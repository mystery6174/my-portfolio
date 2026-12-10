import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import {
  IconBriefcase,
  IconMapPin,
  IconCheck,
  IconArrowUpRight,
  IconDatabase,
  IconChart,
  IconFileText,
  IconLayers,
  IconCalendar,
} from './Icons';

const experienceData = {
  internship: {
    company: 'Quality Software Technology',
    location: 'Thane, Maharashtra',
    role: 'Data Analyst Intern',
    duration: 'Jul 2024 - Oct 2024',
    description:
      'Cleaned, transformed, and structured raw datasets to ensure data integrity for analysis and reporting, creating visualizations and database queries to extract actionable insights.',
    keyResponsibilities: [
      'Cleaned, transformed, and structured raw datasets to ensure data integrity for analysis and reporting',
      'Created data visualizations and analytical reports to uncover trends and support data-driven decisions',
      'Utilized core analytical tools, REST APIs, web scraping, and database queries to streamline workflows',
      'Worked with relational databases and On-Line Analytical Processing (OLAP) concepts',
    ],
    skills: ['Python', 'Pandas', 'NumPy', 'SQL', 'Data Cleaning', 'Web Scraping', 'EDA', 'OLAP'],
  },
  projects: [
    {
      category: 'Fundamentals',
      icon: IconLayers,
      items: [
        {
          title: 'Days to Time Convertor',
          description: 'A utility tool to convert days into structured time formats',
          link: 'https://colab.research.google.com/drive/14oq4OnQGg-fSj7hvykvsiIedmaMLlyMv#scrollTo=so5CwKE4-tMS',
        },
      ],
    },
    {
      category: 'Data Gathering',
      icon: IconDatabase,
      items: [
        {
          title: 'API Data Collection',
          description: 'Fetching data from REST APIs and processing JSON responses',
          link: 'https://colab.research.google.com/drive/14gcn0AzE91lZVgFTiTJeeM0bFZrzmpJo#scrollTo=ICRUoqgY2uEV',
        },
        {
          title: 'Web Scraping',
          description: 'Extracting structured data from websites using BeautifulSoup and Selenium',
          link: 'https://colab.research.google.com/drive/1OJ23-wfnEjRajSimchuxMEjImoY8bRLq#scrollTo=nRHZY-Fxf_lp',
        },
        {
          title: 'Database Operations',
          description: 'Working with relational databases and SQL queries for data retrieval',
          link: 'https://colab.research.google.com/drive/192pdWxEMQY23Mlf6J0HamTI_j3JQKaw7#scrollTo=-Yb_55bcOTLJ',
        },
      ],
    },
    {
      category: 'Data Cleaning',
      icon: IconFileText,
      items: [
        {
          title: 'Clinical Trial Data',
          description: 'Cleaning and preprocessing clinical trial datasets',
          link: 'https://colab.research.google.com/drive/1KBvaDqLYKs79aeY7-IyEAs-mtlUqQXfj',
        },
        {
          title: 'Badly Structured Sales Data (1)',
          description: 'Handling malformed and inconsistent sales records',
          link: 'https://colab.research.google.com/drive/1ahk_5IjIs_0PVntCqmXr4w7fHpOeHP4O',
        },
        {
          title: 'Badly Structured Sales Data (2)',
          description: 'Advanced data cleaning pipelines for complex datasets',
          link: 'https://colab.research.google.com/drive/1XxyWmSQhmjylvPxDCBKCHTwkFuFLpfrd',
        },
        {
          title: 'Titanic Dataset',
          description: 'Preprocessing and feature imputation on the Titanic dataset',
          link: 'https://colab.research.google.com/drive/1Ds_VV2VcBpxZC8rdva1FNSo_V30E4yeJ',
        },
      ],
    },
    {
      category: 'Exploratory Data Analysis (EDA)',
      icon: IconChart,
      items: [
        {
          title: 'Titanic EDA',
          description: 'Statistical analysis and visualizations of Titanic passenger survival',
          link: 'https://colab.research.google.com/drive/1Ds_VV2VcBpxZC8rdva1FNSo_V30E4yeJ',
        },
        {
          title: 'Sales Data EDA',
          description: 'Comprehensive exploratory analysis of sales patterns',
          link: 'https://colab.research.google.com/drive/1ahk_5IjIs_0PVntCqmXr4w7fHpOeHP4O',
        },
        {
          title: 'Product Dataset EDA',
          description: 'In-depth analysis of product performance metrics',
          link: 'https://colab.research.google.com/drive/194FkG25T5rDVtLZsu7TQJX0h0GuPL40k',
        },
      ],
    },
    {
      category: 'End-to-End Data Workflow',
      icon: IconChart,
      items: [
        {
          title: 'Complete Data Analysis Process',
          description: 'Full pipeline demonstrating acquisition, cleaning, and visualization stages',
          link: 'https://colab.research.google.com/drive/1fDME0lIppJSvGXA239b6vyGXhoTf6y78',
        },
      ],
    },
  ],
};

export default function Experience() {
  const [expandedCategory, setExpandedCategory] = useState(0);
  const [ref, isVisible] = useReveal();

  return (
    <section id="experience" className="relative max-w-6xl mx-auto px-6 py-20">
      <div className="neu-divider mb-16 opacity-70" />
      <div ref={ref} className={`max-w-5xl mx-auto reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="neu-pill inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-mono theme-accent mb-4">
          <span>PROFESSIONAL EXPERIENCE</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold theme-text-main tracking-tight mb-12 uppercase">
          Internship &amp; <span className="opacity-80">Analytics</span>
        </h2>

        {/* Internship Card */}
        <div className="mb-14 glass-card rounded-3xl p-6 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="neu-inset-sm text-xs font-mono font-semibold theme-accent px-3 py-1 rounded-xl">
                  INTERNSHIP
                </span>
                <span className="neu-pill inline-flex items-center gap-1.5 text-xs font-mono font-bold theme-text-main px-3 py-1 rounded-xl">
                  <IconBriefcase className="w-3.5 h-3.5 theme-accent" />
                  <span>{experienceData.internship.role}</span>
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold theme-text-main">
                {experienceData.internship.company}
              </h3>
            </div>

            <div className="sm:text-right flex flex-col sm:items-end gap-2">
              <span className="neu-pill inline-flex items-center gap-1.5 text-xs font-mono theme-text-soft px-3.5 py-1.5 rounded-full font-medium">
                <IconCalendar className="w-3.5 h-3.5 theme-accent" />
                <span>{experienceData.internship.duration}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono theme-text-muted">
                <IconMapPin className="w-3.5 h-3.5 theme-accent" />
                <span>{experienceData.internship.location}</span>
              </span>
            </div>
          </div>

          <p className="theme-text-soft text-sm leading-relaxed mb-6">
            {experienceData.internship.description}
          </p>

          <div className="neu-divider my-6 opacity-60" />

          <div className="mb-6">
            <h4 className="text-xs font-mono font-semibold theme-text-muted uppercase tracking-wider mb-4">
              Key Responsibilities
            </h4>
            <ul className="grid sm:grid-cols-2 gap-3.5">
              {experienceData.internship.keyResponsibilities.map((responsibility, index) => (
                <li key={index} className="neu-inset-sm p-3.5 rounded-2xl flex items-start gap-2.5 text-sm theme-text-soft">
                  <span className="neu-pill mt-0.5 p-1 rounded-lg theme-accent flex-shrink-0">
                    <IconCheck className="w-3.5 h-3.5" />
                  </span>
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="neu-divider my-5 opacity-60" />

          <div className="flex flex-wrap gap-2">
            {experienceData.internship.skills.map((skill, index) => (
              <span
                key={index}
                className="neu-pill inline-block px-3 py-1.5 text-xs font-mono font-semibold theme-text-main rounded-xl"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Data Analysis Notebooks Accordion */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider theme-accent font-semibold">
                Google Colab Portfolio
              </span>
              <h3 className="text-2xl font-bold theme-text-main mt-1">
                Data Analysis Notebooks
              </h3>
            </div>
            <p className="text-xs font-mono theme-text-muted">
              Python · Pandas · NumPy · Visualization
            </p>
          </div>

          <div className="space-y-4">
            {experienceData.projects.map((projectGroup, groupIndex) => {
              const GroupIcon = projectGroup.icon;
              const isOpen = expandedCategory === groupIndex;
              return (
                <div key={groupIndex} className="glass-panel rounded-2xl overflow-hidden p-1.5">
                  <button
                    onClick={() => setExpandedCategory(isOpen ? null : groupIndex)}
                    className="w-full flex items-center justify-between p-4 rounded-xl transition"
                  >
                    <div className="flex items-center gap-3.5 text-left">
                      <span className="neu-inset-sm p-2.5 rounded-xl theme-accent">
                        <GroupIcon className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="font-semibold theme-text-main text-base">
                          {projectGroup.category}
                        </h4>
                        <p className="text-xs theme-text-muted font-mono">
                          {projectGroup.items.length} notebook{projectGroup.items.length !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                    <span className="neu-btn p-2 rounded-xl theme-text-soft">
                      <svg
                        className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-3 pb-3 space-y-2.5 pt-2">
                      {projectGroup.items.map((project, itemIndex) => (
                        <a
                          key={itemIndex}
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="neu-inset-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-xl transition group/item"
                        >
                          <div className="min-w-0">
                            <h5 className="font-semibold theme-text-main text-sm group-hover/item:underline">
                              {project.title}
                            </h5>
                            <p className="text-xs theme-text-muted mt-0.5">
                              {project.description}
                            </p>
                          </div>
                          <span className="neu-pill inline-flex items-center gap-1 text-[11px] font-mono theme-accent px-3 py-1.5 rounded-lg self-start sm:self-center flex-shrink-0">
                            <span>Open Colab</span>
                            <IconArrowUpRight className="w-3 h-3" />
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
