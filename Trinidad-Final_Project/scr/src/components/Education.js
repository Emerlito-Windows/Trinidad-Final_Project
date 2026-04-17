import React from 'react';

const educationData = [
  {
    degree: 'Bachelor of Science in Information Technology',
    school: 'University of the Cordilleras',
    period: '2024 – Present',
    location: 'Baguio City, PH',
    description: 'Focusing on web development, data structures, and software engineering. Active member of the IT Society.',
    tags: ['Web Dev', 'Algorithms', 'Databases'],
  },
  {
    degree: 'Senior High School – ICT Track',
    school: 'University of the Cordilleras',
    period: '2022 – 2024',
    location: 'Baguio City, PH',
    description: 'Graduated with honors. Completed projects in basic programming and computer hardware servicing.',
    tags: ['Programming Basics', 'CSS', 'HTML'],
  },
];

const Education = () => {
  return (
    <section className="section-card">
      <h2 className="section-title">Education</h2>
      <div className="space-y-6">
        {educationData.map((edu, i) => (
          <div key={i} className="relative pl-6 border-l-2 border-blue-100 dark:border-blue-900">
            <div className="absolute -left-[7px] top-1 timeline-dot"></div>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">{edu.degree}</h3>
                <p className="text-blue-600 dark:text-blue-400 text-sm font-medium">{edu.school}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded-full">
                  {edu.period}
                </span>
                <p className="text-xs text-gray-400 mt-1">{edu.location}</p>
              </div>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{edu.description}</p>
            <div className="flex flex-wrap gap-2">
              {edu.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;