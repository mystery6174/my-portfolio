import React, { useState } from 'react';

const experienceData = {
  internship: {
    company: "Quality Software Technology",
    location: "Thane, Maharashtra",
    role: "Data Analyst",
    duration: "Completed",
    description: "Gained comprehensive hands-on experience in data analysis, including data collection via APIs and web scraping, data cleaning and preprocessing, exploratory data analysis, and statistical insights generation.",
    keyResponsibilities: [
      "Collected and gathered data using REST APIs and web scraping techniques",
      "Cleaned and preprocessed messy datasets for analysis",
      "Performed exploratory data analysis (EDA) on various datasets",
      "Generated actionable insights from data analysis",
      "Worked with databases and data warehousing concepts"
    ],
    skills: ["Python", "Pandas", "NumPy", "Data Cleaning", "Web Scraping", "EDA", "Statistical Analysis"]
  },
  projects: [
    {
      category: "Fundamentals",
      icon: "🔄",
      items: [
        {
          title: "Days to Time Convertor",
          description: "A utility tool to convert days into time format",
          link: "https://colab.research.google.com/drive/14oq4OnQGg-fSj7hvykvsiIedmaMLlyMv#scrollTo=so5CwKE4-tMS"
        }
      ]
    },
    {
      category: "Data Gathering",
      icon: "📊",
      items: [
        {
          title: "API Data Collection",
          description: "Fetching data from REST APIs and processing responses",
          link: "https://colab.research.google.com/drive/14gcn0AzE91lZVgFTiTJeeM0bFZrzmpJo#scrollTo=ICRUoqgY2uEV"
        },
        {
          title: "Web Scraping",
          description: "Extracting data from websites using BeautifulSoup and Selenium",
          link: "https://colab.research.google.com/drive/1OJ23-wfnEjRajSimchuxMEjImoY8bRLq#scrollTo=nRHZY-Fxf_lp"
        },
        {
          title: "Database Operations",
          description: "Working with databases and SQL queries for data retrieval",
          link: "https://colab.research.google.com/drive/192pdWxEMQY23Mlf6J0HamTI_j3JQKaw7#scrollTo=-Yb_55bcOTLJ"
        }
      ]
    },
    {
      category: "Data Cleaning",
      icon: "🧹",
      items: [
        {
          title: "Clinical Trial Data",
          description: "Cleaning and preprocessing clinical trial dataset",
          link: "https://colab.research.google.com/drive/1KBvaDqLYKs79aeY7-IyEAs-mtlUqQXfj"
        },
        {
          title: "Badly Structured Sales Data (1)",
          description: "Handling malformed and inconsistent sales records",
          link: "https://colab.research.google.com/drive/1ahk_5IjIs_0PVntCqmXr4w7fHpOeHP4O"
        },
        {
          title: "Badly Structured Sales Data (2)",
          description: "Advanced data cleaning techniques for complex datasets",
          link: "https://colab.research.google.com/drive/1XxyWmSQhmjylvPxDCBKCHTwkFuFLpfrd"
        },
        {
          title: "Titanic Dataset",
          description: "Preprocessing the famous Titanic passenger dataset",
          link: "https://colab.research.google.com/drive/1Ds_VV2VcBpxZC8rdva1FNSo_V30E4yeJ"
        }
      ]
    },
    {
      category: "Exploratory Data Analysis (EDA)",
      icon: "📈",
      items: [
        {
          title: "Titanic EDA",
          description: "Statistical analysis and visualizations of Titanic dataset",
          link: "https://colab.research.google.com/drive/1Ds_VV2VcBpxZC8rdva1FNSo_V30E4yeJ"
        },
        {
          title: "Sales Data EDA",
          description: "Comprehensive exploratory analysis of sales patterns",
          link: "https://colab.research.google.com/drive/1ahk_5IjIs_0PVntCqmXr4w7fHpOeHP4O"
        },
        {
          title: "Product Dataset EDA",
          description: "In-depth analysis of product performance metrics",
          link: "https://colab.research.google.com/drive/194FkG25T5rDVtLZsu7TQJX0h0GuPL40k"
        }
      ]
    },
    {
      category: "Data Analysis Workflow",
      icon: "🔬",
      items: [
        {
          title: "Complete Data Analysis Process",
          description: "End-to-end workflow demonstrating all stages of data analysis",
          link: "https://colab.research.google.com/drive/1fDME0lIppJSvGXA239b6vyGXhoTf6y78"
        }
      ]
    }
  ]
};

export default function Experience() {
  const [expandedCategory, setExpandedCategory] = useState(null);

  return (
    <section id="experience" className="relative max-w-6xl mx-auto px-6 py-20 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-4xl mx-auto">

        {/* Section Header */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-mono text-blue-700 dark:bg-blue-950/30 dark:border-blue-800/60 dark:text-blue-400 mb-3">
          <span>PROFESSIONAL EXPERIENCE</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-12">
          Internship & <span className="text-blue-600 dark:text-blue-450">Projects</span>
        </h2>

        {/* Internship Card */}
        <div className="mb-16">
          <div className="glass-card rounded-2xl p-8 sm:p-10 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition duration-200 bg-gradient-to-br from-blue-50/30 to-transparent dark:from-blue-950/10">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 px-2.5 py-1 rounded-md">
                    INTERNSHIP
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-md">
                    💼 Data Analyst
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {experienceData.internship.company}
                </h3>
                <p className="text-sm font-semibold text-blue-600 dark:text-blue-450 mt-2">
                  {experienceData.internship.role}
                </p>
              </div>

              <div className="sm:text-right flex-shrink-0">
                <span className="inline-block text-xs font-mono text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3.5 py-1.5 rounded-full font-medium">
                  📍 {experienceData.internship.location}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
              {experienceData.internship.description}
            </p>

            {/* Key Responsibilities */}
            <div className="mb-6 pt-6 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-450 uppercase tracking-wider mb-4">
                Key Responsibilities
              </h4>
              <ul className="space-y-2">
                {experienceData.internship.keyResponsibilities.map((responsibility, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-350">
                    <span className="text-blue-600 dark:text-blue-450 font-bold mt-0.5">✓</span>
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-450 uppercase tracking-wider mb-3">
                Technical Skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {experienceData.internship.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="inline-block px-3 py-1.5 text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 rounded-md hover:bg-blue-100 dark:hover:bg-blue-900/40 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Projects Section */}
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-xs font-mono text-purple-700 dark:bg-purple-950/30 dark:border-purple-800/60 dark:text-purple-400 mb-3">
            <span>PROJECT PORTFOLIO</span>
          </div>

          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
            Data Analysis Projects
          </h3>

          <div className="space-y-4">
            {experienceData.projects.map((projectGroup, groupIndex) => (
              <div key={groupIndex} className="relative">
                {/* Category Header - Collapsible */}
                <button
                  onClick={() => setExpandedCategory(expandedCategory === groupIndex ? null : groupIndex)}
                  className="w-full flex items-center justify-between p-4 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-850 hover:border-slate-300 dark:hover:border-slate-700 transition duration-200 group"
                >
                  <div className="flex items-center gap-4 flex-1 text-left">
                    <span className="text-2xl">{projectGroup.icon}</span>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white text-lg">
                        {projectGroup.category}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-1">
                        {projectGroup.items.length} project{projectGroup.items.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                  <svg
                    className={`w-5 h-5 text-slate-600 dark:text-slate-400 transition-transform duration-300 flex-shrink-0 ${expandedCategory === groupIndex ? 'rotate-180' : ''
                      }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </button>

                {/* Project Items - Expandable */}
                {expandedCategory === groupIndex && (
                  <div className="mt-2 space-y-2 ml-0 sm:ml-2">
                    {projectGroup.items.map((project, itemIndex) => (
                      <a
                        key={itemIndex}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-400 dark:hover:border-blue-500/50 hover:bg-blue-50/30 dark:hover:bg-blue-950/20 transition duration-200 group/item"
                      >
                        <div className="flex-1 min-w-0">
                          <h5 className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base group-hover/item:text-blue-600 dark:group-hover/item:text-blue-400 transition">
                            {project.title}
                          </h5>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                            {project.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-[11px] font-mono text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 px-2 py-1 rounded border border-blue-200 dark:border-blue-800/60 whitespace-nowrap">
                            Colab
                          </span>
                          <svg className="w-4 h-4 text-slate-400 dark:text-slate-550 group-hover/item:text-blue-600 dark:group-hover/item:text-blue-400 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3" />
                          </svg>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
          <p className="text-sm text-slate-600 dark:text-slate-355 mb-4">
            <span className="font-semibold text-slate-900 dark:text-white">📄 Internship Report:</span> For detailed insights about the internship experience and methodologies, please refer to the internship completion report.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
            All projects are implemented in Google Colab notebooks with Python, Pandas, NumPy, and data visualization libraries.
          </p>
        </div>
      </div>
    </section>
  );
}
