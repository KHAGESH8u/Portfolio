import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle, ArrowRight, MessageSquare, Github, Linkedin, Phone, MapPin, Shield } from 'lucide-react';
import { HERO_DATA } from '../../data/portfolioData';
import { submitWeb3FormsInquiry } from '../../utils/web3forms';

export const ContactSectionV6: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: '',
    message: ''
  });

  const [botcheck, setBotcheck] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      await submitWeb3FormsInquiry({
        name: formData.name,
        email: formData.email,
        inquiryNature: formData.topic,
        message: formData.message,
        botcheck,
      });
      setFormData({ name: '', email: '', topic: '', message: '' });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to send transmission.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-v6" className="relative w-full min-h-screen snap-start flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-auto">
      {/* Background ambient lighting */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[170px] pointer-events-none" />

      <div className="w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 pointer-events-none">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-black/40 border border-emerald-500/20 backdrop-blur-lg text-xs font-serif text-emerald-300 tracking-widest uppercase mb-4 pointer-events-auto">
            <span>CONTACT</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-white">
            <span className="bg-gradient-to-r from-emerald-200 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
              Initiate Transmission
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 font-light font-sans max-w-xl mx-auto leading-relaxed">
            Direct neural uplink for research collaborations, autonomous systems architecture, and technical advisory.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pointer-events-none">
          
          {/* Left Column: Studio Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 20 }}
            className="lg:col-span-5 space-y-6 pointer-events-auto"
          >
            <div className="rounded-3xl bg-black/40 backdrop-blur-lg border border-emerald-500/20 p-8 sm:p-10 shadow-2xl">
              <h3 className="font-serif text-2xl font-normal text-white mb-2">
                {HERO_DATA.fullName}
              </h3>
              <p className="text-xs font-mono text-emerald-400 mb-6 pb-4 border-b border-emerald-500/15 flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{HERO_DATA.location}</span>
              </p>

              <div className="space-y-5">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-black/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                      DIRECT EMAIL
                    </div>
                    <a
                      href={`mailto:${HERO_DATA.email}`}
                      className="text-sm font-serif text-slate-100 hover:text-emerald-300 transition-colors mt-0.5 block"
                    >
                      {HERO_DATA.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-black/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                      PHONE
                    </div>
                    <a
                      href={`tel:${HERO_DATA.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-serif text-slate-200 hover:text-emerald-300 transition-colors mt-0.5 block"
                    >
                      {HERO_DATA.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-black/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                      GITHUB
                    </div>
                    <a
                      href={HERO_DATA.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-serif text-slate-200 hover:text-emerald-300 transition-colors mt-0.5 block"
                    >
                      @KHAGESH8u
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-black/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                      LINKEDIN
                    </div>
                    <a
                      href={HERO_DATA.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-serif text-slate-200 hover:text-emerald-300 transition-colors mt-0.5 block"
                    >
                      in/khagesh-gajarushi
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick action button for secure email */}
              <div className="mt-8 pt-6 border-t border-emerald-500/20">
                <a
                  href={`mailto:${HERO_DATA.email}?subject=Transmission%20Initiative`}
                  className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-full bg-black/50 border border-emerald-500/40 hover:bg-black/80 text-emerald-300 font-serif text-xs tracking-widest uppercase transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                >
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>SECURE EMAIL</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: High-End Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 20 }}
            className="lg:col-span-7 pointer-events-auto"
          >
            <div className="rounded-3xl bg-black/40 backdrop-blur-lg border border-emerald-500/20 p-8 sm:p-10 shadow-2xl relative overflow-hidden">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-black/50 border border-emerald-400 mx-auto flex items-center justify-center text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-2xl font-normal text-white">
                    TRANSMISSION RECEIVED // I will respond shortly.
                  </h4>
                  <p className="text-sm text-slate-300 font-light max-w-md mx-auto leading-relaxed font-sans">
                    Thank you for initiating contact. Your inquiry has been prioritized and routed to Khagesh.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2.5 rounded-full font-serif text-xs tracking-widest text-emerald-300 bg-black/40 border border-emerald-500/40 hover:bg-black/60 transition-colors uppercase"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    checked={botcheck}
                    onChange={(e) => setBotcheck(e.target.checked)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-serif tracking-widest text-emerald-400 uppercase">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Partner / Engineering Lead"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-emerald-500/25 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 text-sm text-white placeholder-slate-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-serif tracking-widest text-emerald-400 uppercase">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="client@organization.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-emerald-500/25 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 text-sm text-white placeholder-slate-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-serif tracking-widest text-emerald-400 uppercase">
                      Inquiry Nature
                    </label>
                    <input
                      type="text"
                      placeholder="Role Opportunity, Project Collaboration, or General Inquiry"
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-emerald-500/25 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 text-sm text-white placeholder-slate-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-serif tracking-widest text-emerald-400 uppercase">
                      Your Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Describe your architectural vision or bio-digital initiative..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-black/50 border border-emerald-500/25 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 text-sm text-white placeholder-slate-500 transition-colors resize-none"
                    />
                  </div>

                  {submitError && (
                    <div className="p-4 rounded-2xl bg-red-950/60 border border-red-500/40 text-sm text-red-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <span>{submitError}</span>
                      <a
                        href={`mailto:${HERO_DATA.email}`}
                        className="font-serif text-xs tracking-widest uppercase text-emerald-300 underline hover:text-emerald-200 shrink-0"
                      >
                        Open in Email Client
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-full font-serif text-xs font-bold tracking-[0.2em] text-black bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-300 hover:brightness-110 transition-all duration-300 shadow-[0_0_30px_rgba(16,185,129,0.35)] flex items-center justify-center space-x-2 disabled:opacity-50 uppercase"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center space-x-2">
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>TRANSMITTING...</span>
                      </span>
                    ) : (
                      <>
                        <MessageSquare className="w-4 h-4" />
                        <span>DISPATCH CONSULTATION</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactSectionV6;
