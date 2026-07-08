import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['services', 'portfolio', 'contact'];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for trigger

      // Check if we are near the top of the page
      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-primary-bg min-h-screen text-white font-sans selection:bg-accent-lime/30 selection:text-white">
      {/* Top Header/Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Sections */}
      <main>
        {/* Home / Hero Section */}
        <Hero />

        {/* Services & Pricing Section */}
        <Services />

        {/* Portfolio Showcase Grid Section */}
        <Portfolio />

        {/* Contact WhatsApp Inquiry Form Section */}
        <Contact />
      </main>

      {/* Brand Footer */}
      <Footer />
    </div>
  );
};

export default App;
