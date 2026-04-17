import React, { useState } from 'react';
import './index.css';

import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollTo = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">

        {/* Sticky Nav */}
        <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
            <span className="font-bold text-blue-600 dark:text-blue-400 text-lg tracking-tight">
              My Portfolio
            </span>
            <div className="flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200
                    ${activeSection === item.id
                      ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                >
                  {item.label}
                </button>
              ))}
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="ml-3 p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4.22 1.78a1 1 0 011.42 1.42l-.71.7a1 1 0 11-1.41-1.41l.7-.71zM18 9a1 1 0 110 2h-1a1 1 0 110-2h1zM5.64 16.36a1 1 0 00-1.41-1.41l-.71.71a1 1 0 001.41 1.41l.71-.71zM3 10a1 1 0 110 2H2a1 1 0 110-2h1zm2.64-5.64a1 1 0 00-1.41 1.41l.71.7a1 1 0 001.41-1.41l-.71-.7zM10 16a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zm6.36-1.64a1 1 0 10-1.41 1.41l.7.71a1 1 0 001.42-1.42l-.71-.7zM10 6a4 4 0 100 8 4 4 0 000-8z"/>
                  </svg>
                ) : (
                  <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Header */}
        <header className="bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 dark:from-blue-900 dark:via-blue-800 dark:to-indigo-900 text-white py-24 px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="w-24 h-24 rounded-full bg-white/20 border-4 border-white/40 mx-auto mb-6 flex items-center justify-center text-4xl font-bold">
              JD
            </div>
            <h1 className="text-5xl font-bold mb-3 tracking-tight">Trinidad, Emerlito III M.</h1>
            <p className="text-blue-100 text-xl mb-6">Full Stack Developer · Designer · Problem Solver</p>
            <div className="flex justify-center gap-3 flex-wrap">
              <span className="px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-sm backdrop-blur">
                📍 Baguio City, PH
              </span>
              <span className="px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-sm backdrop-blur">
                💼 Open to Work
              </span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-5xl mx-auto px-6 py-12">
          <div id="about"><AboutMe /></div>
          <div id="education"><Education /></div>
          <div id="experience"><Experience /></div>
          <div id="skills"><Skills /></div>
          <div id="contact"><Contact /></div>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 dark:border-gray-700 text-center py-6 text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} Trinidad, Emerlito III M. · Built with React & Tailwind CSS
        </footer>
      </div>
    </div>
  );
}

export default App;