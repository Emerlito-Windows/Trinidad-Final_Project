import React from 'react';

const skillsData = [
  {
    category: 'Frontend',
    icon: '🖥️',
    skills: [
      { name: 'React JS', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'JavaScript', level: 80 },
      { name: 'HTML & CSS', level: 95 },
    ],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'Node.js', level: 65 },
      { name: 'Firebase', level: 70 },
      { name: 'PHP', level: 60 },
      { name: 'MySQL', level: 75 },
    ],
  },
  {
    category: 'Tools & Others',
    icon: '🛠️',
    skills: [
      { name: 'Git & GitHub', level: 80 },
      { name: 'Figma', level: 70 },
      { name: 'VS Code', level: 90 },
      { name: 'Vercel / Netlify', level: 75 },
    ],
  },
];

const SkillBar = ({ name, level }) => (
  <div className="mb-3">
    <div className="flex justify-between text-sm mb-1">
      <span className="text-gray-700 dark:text-gray-300 font-medium">{name}</span>
      <span className="text-gray-400 dark:text-gray-500">{level}%</span>
    </div>
    <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-700"
        style={{ width: `${level}%` }}
      ></div>
    </div>
  </div>
);

const Skills = () => {
  return (
    <section className="section-card">
      <h2 className="section-title">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillsData.map((group) => (
          <div key={group.category} className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
            <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4 flex items-center gap-2">
              <span>{group.icon}</span>
              {group.category}
            </h3>
            {group.skills.map((skill) => (
              <SkillBar key={skill.name} {...skill} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;