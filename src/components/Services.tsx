import React from 'react';
import { motion } from 'framer-motion';
import { Check, Globe, Layers, Cpu, ShieldCheck } from 'lucide-react';
import type { Service } from '../types';


const servicesData: Service[] = [
  {
    id: 'lite',
    title: 'Lite Package',
    description: 'Perfect for personal branding, campaigns, or simple landing pages.',
    price: 'Rp 2.5M',
    icon: 'Globe',
    features: [
      'Single-Page Responsive Design',
      'Direct WhatsApp Order Integration',
      'Basic SEO & Meta Configuration',
      'Free Domain & SSL (1 Year)',
      '3-Days Delivery Guarantee',
    ],
  },
  {
    id: 'pro',
    title: 'Pro Package',
    description: 'Ideal for established businesses and brands seeking high-performance websites.',
    price: 'Rp 5.0M',
    icon: 'Layers',
    popular: true,
    features: [
      'Up to 5 Pages & Custom Layouts',
      'Speed-Optimized & Porsche-inspired UX',
      'Contact Forms & Lead Tracker',
      'Advanced SEO & Analytics Integration',
      '1-Week Delivery & 1-Year Hosting',
    ],
  },
  {
    id: 'elite',
    title: 'Elite Package',
    description: 'Bespoke custom software and web applications tailored for complex operations.',
    price: 'Rp 12.0M+',
    icon: 'Cpu',
    features: [
      'Custom React/Next.js Framework',
      'Secure Authentication & Database API',
      'Payment Gateway Integration',
      'Complete CMS / Dashboard Panel',
      '30-Days Dedicated Post-Launch Support',
    ],
  },
];

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Globe':
      return <Globe size={24} className="text-accent-cyan" />;
    case 'Layers':
      return <Layers size={24} className="text-accent-lime" />;
    case 'Cpu':
      return <Cpu size={24} className="text-accent-cyan" />;
    default:
      return <Globe size={24} className="text-accent-cyan" />;
  }
};

const Services: React.FC = () => {
  return (
    <section id="services" className="relative py-24 bg-primary-bg overflow-hidden border-t border-white/5">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent-cyan/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-xs uppercase tracking-widest text-accent-cyan font-bold mb-3"
          >
            Services & Pricing
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl md:text-5xl font-extrabold uppercase text-white mb-6"
          >
            Our Service Offerings
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-text-secondary text-base font-light"
          >
            Choose a solution calibrated to match your digital goals. High speed, responsive layouts, and conversion-ready frameworks.
          </motion.p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {servicesData.map((service, index) => {
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex flex-col justify-between p-8 rounded-2xl glass-panel border transition-all duration-500 hover:-translate-y-2 ${
                  service.popular
                    ? 'border-accent-lime/30 shadow-[0_0_35px_rgba(57,255,20,0.1)] glow-lime'
                    : 'border-white/5 hover:border-accent-cyan/30'
                }`}
              >
                {/* Popular Badge */}
                {service.popular && (
                  <span className="absolute -top-3.5 right-6 px-3.5 py-1 bg-accent-lime text-black text-[10px] font-extrabold uppercase tracking-widest rounded-full shadow-lg">
                    Most Popular
                  </span>
                )}

                {/* Card Top */}
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                    {getIcon(service.icon)}
                  </div>

                  <h4 className="font-heading font-extrabold text-xl uppercase tracking-wide text-white mb-2">
                    {service.title}
                  </h4>
                  <p className="text-xs text-text-secondary mb-6 font-light">
                    {service.description}
                  </p>

                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-3xl font-extrabold text-white tracking-tight">{service.price}</span>
                    <span className="text-xs text-text-secondary font-mono">/ Project</span>
                  </div>

                  <div className="h-[1px] bg-white/5 mb-8" />

                  {/* Features List */}
                  <ul className="space-y-4 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check size={16} className={`shrink-0 mt-0.5 ${service.popular ? 'text-accent-lime' : 'text-accent-cyan'}`} />
                        <span className="text-xs text-text-secondary font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Button */}
                <a
                  href={`#contact?service=${encodeURIComponent(service.title)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' });
                      // Try to select the service in the contact form
                      const selectEl = document.getElementById('service-select') as HTMLSelectElement;
                      if (selectEl) {
                        selectEl.value = service.id;
                      }
                    }
                  }}
                  className={`w-full text-center py-3.5 uppercase font-bold text-xs tracking-wider rounded-full transition-all duration-300 ${
                    service.popular
                      ? 'bg-accent-lime text-black hover:bg-white'
                      : 'bg-white/5 border border-white/10 text-white hover:bg-white hover:text-black'
                  }`}
                >
                  Choose {service.title.split(' ')[0]}
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Small Trust Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-16 text-center border border-white/5 rounded-2xl p-6 bg-white/[0.01]"
        >
          <p className="text-xs md:text-sm text-text-secondary flex flex-wrap justify-center items-center gap-2">
            <ShieldCheck className="text-accent-lime shrink-0" size={18} />
            All packages include fully managed server setup, basic security testing, and standard mobile responsiveness.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
