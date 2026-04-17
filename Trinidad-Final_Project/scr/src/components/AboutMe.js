import React from 'react';

const AboutMe = () => {
  return (
    <section className="section-card">
      <h2 className="section-title">About Me</h2>
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1">
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            Hi! I'm <span className="font-semibold text-blue-600 dark:text-blue-400">Trinidad, Emerlito III M.</span>, 
            a passionate full-stack developer based in Baguio City. I love crafting clean, 
            efficient, and user-friendly web applications that make a real difference.
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            When I'm not coding, you'll find me exploring the Cordillera mountains, 
            drinking too much coffee, and tinkering with side projects.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:min-w-[220px]">
          {[
            { label: 'Projects', value: '12+' },
            { label: 'Technologies', value: '8+' },
            { label: 'Years Studying', value: '3' },
            { label: 'Cups of Coffee', value: '∞' },
          ].map((stat) => (
            <div key={stat.label} className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 text-center border border-blue-100 dark:border-blue-800">
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stat.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutMe;