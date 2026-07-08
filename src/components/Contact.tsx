import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageSquare, Mail, ShieldAlert } from 'lucide-react';
import type { ContactForm } from '../types';


const Contact: React.FC = () => {
  const [form, setForm] = useState<ContactForm>({
    name: '',
    email: '',
    service: 'pro',
    details: '',
  });

  const [errors, setErrors] = useState<Partial<ContactForm>>({});

  const servicesMap = {
    lite: 'Lite Package (Rp 2.5M)',
    pro: 'Pro Package (Rp 5.0M)',
    elite: 'Elite Package (Rp 12.0M+)',
    other: 'Other Custom Development',
  };

  const validate = () => {
    const tempErrors: Partial<ContactForm> = {};
    if (!form.name.trim()) tempErrors.name = 'Name is required';
    if (!form.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = 'Please provide a valid email';
    }
    if (!form.details.trim()) tempErrors.details = 'Project details are required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactForm]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Compile WhatsApp message template
    const serviceName = servicesMap[form.service as keyof typeof servicesMap] || form.service;
    const whatsappText = `Halo Damaralabs, saya *${form.name}* (${form.email}). Saya ingin memesan layanan *${serviceName}* dengan detail proyek: *${form.details}*`;

    // WhatsApp redirect link (using the developer number - e.g. placeholder wa.me/628123456789 or dynamic)
    // We can use 62895601111666 or similar, let's use a standard format or custom
    const targetPhone = '62895329851723'; // Representative business number placeholder
    const encodedText = encodeURIComponent(whatsappText);
    const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedText}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="relative py-24 bg-primary-bg overflow-hidden border-t border-white/5">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-accent-cyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Info Side */}
          <div className="lg:col-span-5 text-left">
            <h2 className="font-heading text-xs uppercase tracking-widest text-accent-cyan font-bold mb-3">
              Start a Project
            </h2>
            <h3 className="font-heading text-3xl md:text-5xl font-extrabold uppercase text-white tracking-tight mb-8">
              Let's build <br />something epic
            </h3>
            <p className="text-text-secondary text-base font-light mb-12 max-w-md leading-relaxed">
              Have an idea or a design proposal? Fill out the brief spec form and we'll instantly connect you via WhatsApp to align on timeline, quote, and deployment.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent-lime">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-xs text-text-secondary uppercase tracking-widest font-bold">Email Us</h4>
                  <p className="text-sm font-medium text-white">hello@damaralabs.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent-cyan">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <h4 className="text-xs text-text-secondary uppercase tracking-widest font-bold">Instant WA Chat</h4>
                  <p className="text-sm font-medium text-white">+62 895-3298-51723</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-8 md:p-10 rounded-2xl border border-white/5 relative"
            >
              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`w-full px-4 py-3 bg-primary-bg border ${errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-accent-cyan'
                      } rounded-xl text-white placeholder-white/20 text-sm focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-accent-cyan/30`}
                  />
                  {errors.name && (
                    <span className="text-xs text-red-400 mt-1.5 flex items-center gap-1">
                      <ShieldAlert size={12} /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-3 bg-primary-bg border ${errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-accent-cyan'
                      } rounded-xl text-white placeholder-white/20 text-sm focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-accent-cyan/30`}
                  />
                  {errors.email && (
                    <span className="text-xs text-red-400 mt-1.5 flex items-center gap-1">
                      <ShieldAlert size={12} /> {errors.email}
                    </span>
                  )}
                </div>

                {/* Service Select */}
                <div>
                  <label htmlFor="service-select" className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">
                    Service Needed
                  </label>
                  <select
                    id="service-select"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-primary-bg border border-white/10 focus:border-accent-cyan rounded-xl text-white text-sm focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-accent-cyan/30 appearance-none cursor-pointer"
                  >
                    <option value="lite">Lite Package (Rp 2.5M)</option>
                    <option value="pro">Pro Package (Rp 5.0M)</option>
                    <option value="elite">Elite Package (Rp 12.0M+)</option>
                    <option value="other">Other / Custom Website</option>
                  </select>
                </div>

                {/* Project Details */}
                <div>
                  <label htmlFor="details" className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">
                    Project Details
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    value={form.details}
                    onChange={handleChange}
                    placeholder="Describe your website requirements, desired features, or reference links..."
                    className={`w-full px-4 py-3 bg-primary-bg border ${errors.details ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-accent-cyan'
                      } rounded-xl text-white placeholder-white/20 text-sm focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-accent-cyan/30 resize-none`}
                  />
                  {errors.details && (
                    <span className="text-xs text-red-400 mt-1.5 flex items-center gap-1">
                      <ShieldAlert size={12} /> {errors.details}
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 bg-accent-lime text-black font-bold uppercase text-xs tracking-wider rounded-full hover:bg-white active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(57,255,20,0.2)] flex items-center justify-center gap-2"
                >
                  Send Proposal <Send size={14} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
