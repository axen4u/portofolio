import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code2, Globe, Cpu } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent-cyan/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-accent-lime/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Grid Pattern Background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left Side text content */}
        <div className="lg:col-span-7 flex flex-col text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 self-start px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 bg-accent-lime rounded-full animate-ping" />
            <span className="text-xs uppercase tracking-widest font-semibold text-text-secondary">
              Available for Q3 2026 Projects
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.05] uppercase"
          >
            We Build <br />
            <span className="text-gradient-cyan">High-Performance</span> <br />
            Digital Solutions
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-lg md:text-xl text-text-secondary max-w-xl mb-10 leading-relaxed font-light"
          >
            Luxury-grade design meets high-performance engineering. We develop bespoke websites and web applications designed to convert your visitors into clients.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="px-8 py-4 bg-accent-lime text-black font-bold uppercase text-xs tracking-wider rounded-full hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_30px_rgba(57,255,20,0.35)]"
            >
              Get Web Design
            </a>
            <a
              href="#portfolio"
              className="px-8 py-4 bg-transparent border border-white/15 text-white font-bold uppercase text-xs tracking-wider rounded-full hover:bg-white/5 hover:border-accent-cyan active:scale-95 transition-all duration-300"
            >
              View Work
            </a>
          </motion.div>
        </div>

        {/* Right Side Visual Element */}
        <div className="lg:col-span-5 hidden lg:flex justify-center items-center relative">
          {/* Main Decorative Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', damping: 15, stiffness: 60, delay: 0.4 }}
            className="glass-panel w-[380px] p-8 rounded-2xl shadow-2xl relative border border-white/10 overflow-hidden"
          >
            {/* Top Bar Decoration */}
            <div className="flex gap-1.5 mb-8">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <span className="w-3 h-3 rounded-full bg-accent-lime/60" />
            </div>

            {/* Content Mockup */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-accent-cyan">
                  <Code2 size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-white uppercase text-sm tracking-wider">Damaralabs Engine</h3>
                  <p className="text-xs text-text-secondary">v4.0.0 Stable</p>
                </div>
              </div>

              <div className="h-[2px] bg-white/5" />

              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs text-text-secondary">
                  <span>Speed Performance</span>
                  <span className="text-accent-lime font-bold">100%</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-accent-lime rounded-full" />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs text-text-secondary">
                  <span>SEO Score</span>
                  <span className="text-accent-cyan font-bold">98/100</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="w-[98%] h-full bg-accent-cyan rounded-full" />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <span className="text-xs font-mono text-text-secondary">Status: Deploying...</span>
                <span className="text-xs text-accent-lime font-bold uppercase tracking-wider flex items-center gap-1">
                  Active <span className="inline-block w-2 h-2 rounded-full bg-accent-lime animate-ping" />
                </span>
              </div>
            </div>

            {/* Glowing Accent Ring inside card */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent-cyan/10 rounded-full blur-2xl pointer-events-none" />
          </motion.div>

          {/* Background Floating Elements */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 glass-panel p-4 rounded-xl flex items-center gap-3 border border-white/5"
          >
            <Globe className="text-accent-cyan" size={20} />
            <span className="text-xs font-semibold text-white tracking-wider uppercase">SEO Optimized</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-8 -left-8 glass-panel p-4 rounded-xl flex items-center gap-3 border border-white/5"
          >
            <Cpu className="text-accent-lime" size={20} />
            <span className="text-xs font-semibold text-white tracking-wider uppercase">Snappy UX</span>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-secondary hover:text-white cursor-pointer transition-colors duration-300">
        <a href="#services" className="flex flex-col items-center gap-1.5">
          <span className="text-[10px] uppercase font-bold tracking-widest">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown size={14} />
          </motion.div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
