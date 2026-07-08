import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../types';


import dashboardImg from '../assets/portfolio_dashboard.png';
import cryptoImg from '../assets/portfolio_crypto.png';
import creativeImg from '../assets/portfolio_creative.png';

const projectsData: Project[] = [
  {
    id: 'dashboard',
    title: 'Pulse SaaS Engine',
    category: 'web-app',
    image: dashboardImg,
    description: 'A high-performance real-time SaaS dashboard featuring custom analytics charts and high speed data synchronization.',
    demoUrl: '#',
    tags: ['React', 'TypeScript', 'Tailwind v4', 'ApexCharts', 'Framer Motion'],
  },
  {
    id: 'crypto',
    title: 'Aether Trading Portal',
    category: 'landing-page',
    image: cryptoImg,
    description: 'A sleek cryptocurrency trading landing page displaying live market candles, tickers, and interactive trading inputs.',
    demoUrl: '#',
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'WebSocket API'],
  },
  {
    id: 'creative',
    title: 'Aura Luxury Chronos',
    category: 'creative',
    image: creativeImg,
    description: 'An elegant minimalist showcase website for high-end mechanical luxury timepieces and brand storytelling.',
    demoUrl: '#',
    tags: ['React', 'Vite', 'Tailwind v4', 'Custom Animation', 'GLSL Shaders'],
  },
];

const categories = [
  { id: 'all', name: 'All Work' },
  { id: 'web-app', name: 'Web Apps' },
  { id: 'landing-page', name: 'Landing Pages' },
  { id: 'creative', name: 'Creative Projects' },
];

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = activeCategory === 'all'
    ? projectsData
    : projectsData.filter(project => project.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-24 bg-primary-bg overflow-hidden border-t border-white/5">
      {/* Decorative Glow */}
      <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-accent-lime/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-heading text-xs uppercase tracking-widest text-accent-lime font-bold mb-3">
              Selected Projects
            </h2>
            <h3 className="font-heading text-3xl md:text-5xl font-extrabold uppercase text-white tracking-tight">
              Our Portfolio
            </h3>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap gap-2 md:gap-4 border-b border-white/5 pb-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 relative ${
                    isActive ? 'text-accent-cyan font-bold' : 'text-text-secondary hover:text-white'
                  }`}
                >
                  {cat.name}
                  {isActive && (
                    <motion.span
                      layoutId="portfolioActiveTab"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-cyan"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={project.id}
                className="group relative rounded-2xl overflow-hidden glass-panel border border-white/5 aspect-[4/3] flex flex-col justify-end"
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Overlay Gradient (Porsche-style luxury contrast) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-[#0B0C10]/40 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-95" />
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 p-6 md:p-8 transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
                  {/* Project Tag */}
                  <span className="text-[10px] uppercase font-bold tracking-widest text-accent-cyan mb-2.5 inline-block">
                    {categories.find(c => c.id === project.category)?.name.replace(' Projects', '').replace('s', '')}
                  </span>

                  {/* Title */}
                  <h4 className="font-heading font-extrabold text-xl uppercase tracking-wide text-white mb-2 flex items-center gap-1.5 group/title">
                    {project.title}
                    <ArrowUpRight
                      size={18}
                      className="text-text-secondary group-hover/title:text-accent-lime group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all duration-300"
                    />
                  </h4>

                  {/* Description */}
                  <p className="text-xs text-text-secondary line-clamp-2 mb-4 font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-md text-[9px] font-mono text-text-secondary uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Border Hover Glow */}
                <div className="absolute inset-0 border border-transparent group-hover:border-accent-cyan/20 rounded-2xl pointer-events-none transition-colors duration-300" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
