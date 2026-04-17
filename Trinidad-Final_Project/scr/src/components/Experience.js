import React, { useState } from 'react';

const experienceData = [
  {
    role: 'Frontend Developer Intern',
    company: 'TechStart PH',
    period: 'Jun 2024 – Aug 2024',
    type: 'Internship',
    description: 'Developed responsive UI components using React and Tailwind CSS. Collaborated with a remote team using Git and Agile methodologies.',
    highlights: ['Built 5+ reusable React components', 'Reduced page load time by 20%', 'Participated in daily standups'],
  },
  {
    role: 'Freelance Web Developer',
    company: 'Self-Employed',
    period: '2023 – Present',
    type: 'Freelance',
    description: 'Designed and built websites for local businesses in Baguio City. Handled client communication, design, and deployment end-to-end.',
    highlights: ['Delivered 4 client websites', 'Used React, Tailwind, and Firebase', 'Managed hosting on Vercel & Netlify'],
  },
];

const Experience = () => {
  const [expanded, setExpanded] = useState(null);

  return (
    <section className="section-card">
      <h2 className="section-title">Experience</h2>
      <div className="space-y-5">
        {experienceData.map((exp, i) => (
          <div
            key={i}
            className="border border-gray-100 dark:border-gray-700 rounded-xl overflow-hidden transition-all duration-200"
          >
            <button
              onClick={() => setExpanded(expanded === i ? null : i)}
              className="w-full text-left p-5 hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-800 dark:text-white">{exp.role}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800">
                      {exp.type}
                    </span>
                  </div>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">{exp.company}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs text-gray-400 dark:text-gray-500">{exp.period}</span>
                  <p className="text-gray-400 mt-1 text-xs">{expanded === i ? '▲ less' : '▼ more'}</p>
                </div>
              </div>
            </button>
            {expanded === i && (
              <div className="px-5 pb-5 border-t border-gray-100 dark:border-gray-700 pt-4">
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{exp.description}</p>
                <ul className="space-y-1">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0"></span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;