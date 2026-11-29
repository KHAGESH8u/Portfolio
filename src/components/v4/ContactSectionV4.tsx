import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle, Send, Github, Linkedin, Phone, MapPin, Shield } from 'lucide-react';
import { HERO_DATA } from '../../data/portfolioData';
import { submitWeb3FormsInquiry } from '../../utils/web3forms';

export const ContactSectionV4: React.FC = () => {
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
    <section
      id="contact-v4"
      className="relative w-full min-h-screen snap-start flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-auto"
    >
      {/* Background ambient lighting */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[170px] pointer-events-none" />

      <div className="w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 pointer-events-none">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#042626] border border-white/30 text-xs font-serif text-white tracking-widest uppercase mb-3 pointer-events-auto">
            <span>CONTACT</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-white">
            <span className="bg-gradient-to-r from-white via-slate-100 to-teal-200 bg-clip-text text-transparent">
              Initiate Transmission
            </span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-teal-50 font-light font-sans max-w-xl mx-auto leading-relaxed">
            Direct neural uplink for research collaborations, autonomous systems architecture, and technical advisory.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pointer-events-none">
          
          {/* Left Column: Studio Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 20 }}
            className="lg:col-span-5 space-y-5 pointer-events-none"
          >
            <div className="rounded-3xl bg-[#021b1b]/85 backdrop-blur-3xl border border-white/25 p-7 sm:p-8 shadow-2xl pointer-events-auto">
              <h3 className="font-serif text-2xl font-normal text-white mb-2">
                {HERO_DATA.fullName}
              </h3>
              <p className="text-xs font-mono text-teal-300 mb-6 pb-4 border-b border-white/15 flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{HERO_DATA.location}</span>
              </p>

              <div className="space-y-4 text-sm font-sans font-light">
                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-full bg-[#042626] border border-white/20 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-teal-300 uppercase tracking-widest">
                      DIRECT EMAIL
                    </div>
                    <a
                      href={`mailto:${HERO_DATA.email}`}
                      className="text-white hover:text-teal-200 transition-colors font-serif text-base"
                    >
                      {HERO_DATA.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-full bg-[#042626] border border-white/20 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-teal-300 uppercase tracking-widest">
                      PHONE
                    </div>
                    <a
                      href={`tel:${HERO_DATA.phone.replace(/\s+/g, '')}`}
                      className="text-white hover:text-teal-200 transition-colors font-serif text-base"
                    >
                      {HERO_DATA.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-full bg-[#042626] border border-white/20 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-teal-300 uppercase tracking-widest">
                      GITHUB
                    </div>
                    <a
                      href={HERO_DATA.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white hover:text-teal-200 transition-colors font-serif text-base"
                    >
                      @KHAGESH8u
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-full bg-[#042626] border border-white/20 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-teal-300 uppercase tracking-widest">
                      LINKEDIN
                    </div>
                    <a
                      href={HERO_DATA.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white hover:text-teal-200 transition-colors font-serif text-base"
                    >
                      in/khagesh-gajarushi
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick action button for secure email */}
              <div className="mt-8 pt-6 border-t border-white/15">
                <a
                  href={`mailto:${HERO_DATA.email}?subject=Transmission%20Initiative`}
                  className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-full bg-[#042626] border border-white/40 hover:border-white text-white font-serif text-xs tracking-widest uppercase transition-all duration-300 shadow-[0_0_20px_rgba(45,212,191,0.2)]"
                >
                  <Shield className="w-4 h-4 text-teal-300" />
                  <span>SECURE EMAIL</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Luxury Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 90, damping: 20 }}
            className="lg:col-span-7 pointer-events-none"
          >
            <div className="relative rounded-3xl bg-[#021b1b]/85 backdrop-blur-3xl border border-white/25 p-7 sm:p-10 shadow-2xl pointer-events-auto">
              {/* Porcelain specular edge */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none" />

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-teal-500/20 border border-teal-300 mx-auto flex items-center justify-center text-teal-200 shadow-[0_0_30px_rgba(45,212,191,0.4)]">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-3xl font-normal text-white">
                    TRANSMISSION RECEIVED // I will respond shortly.
                  </h4>
                  <p className="text-sm text-teal-100 font-sans font-light max-w-md mx-auto leading-relaxed">
                    Thank you for your dispatch. Your consultation request has been delivered directly to Khagesh and will receive prompt attention.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-8 py-3 rounded-full font-serif text-xs tracking-widest text-[#011414] bg-gradient-to-r from-teal-200 to-white font-bold uppercase transition-all duration-300 hover:brightness-110"
                  >
                    DISPATCH ANOTHER TRANSMISSION
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 font-sans">
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    checked={botcheck}
                    onChange={(e) => setBotcheck(e.target.checked)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-serif uppercase tracking-widest text-teal-200">
                        YOUR NAME / INSTITUTION *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Dr. Julian Vance"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-[#011414]/80 border border-white/20 focus:border-white focus:outline-none focus:ring-1 focus:ring-white text-sm text-white placeholder-teal-600 font-serif transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-serif uppercase tracking-widest text-teal-200">
                        ELECTRONIC EMAIL *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="julian.vance@quantum-ai.org"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-[#011414]/80 border border-white/20 focus:border-white focus:outline-none focus:ring-1 focus:ring-white text-sm text-white placeholder-teal-600 font-serif transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-serif uppercase tracking-widest text-teal-200">
                      CONSULTATION OBJECTIVE
                    </label>
                    <input
                      type="text"
                      placeholder="Role Opportunity, Project Collaboration, or General Inquiry"
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#011414]/80 border border-white/20 focus:border-white focus:outline-none focus:ring-1 focus:ring-white text-sm text-white placeholder-teal-600 font-serif transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-serif uppercase tracking-widest text-teal-200">
                      DISPATCH NARRATIVE *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Articulate the parameters of your project, engagement, or organizational timeline..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#011414]/80 border border-white/20 focus:border-white focus:outline-none focus:ring-1 focus:ring-white text-sm text-white placeholder-teal-600 font-serif transition-colors resize-none"
                    />
                  </div>

                  {submitError && (
                    <div className="p-4 rounded-2xl bg-red-950/60 border border-red-500/40 text-sm text-red-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <span>{submitError}</span>
                      <a
                        href={`mailto:${HERO_DATA.email}`}
                        className="font-serif text-xs tracking-widest uppercase text-teal-200 underline hover:text-white shrink-0"
                      >
                        Open in Email Client
                      </a>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-white/10">
                    <div className="flex items-center space-x-2 text-xs font-serif text-teal-200">
                      <span className="w-2 h-2 rounded-full bg-teal-300 animate-pulse" />
                      <span>DIRECT TRANSMISSION PROTOCOL ACTIVE</span>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-3.5 rounded-full font-serif text-xs font-bold tracking-widest text-[#011414] bg-gradient-to-r from-teal-200 via-white to-teal-300 hover:brightness-110 shadow-[0_0_25px_rgba(45,212,191,0.4)] hover:shadow-[0_0_35px_rgba(45,212,191,0.6)] hover:scale-[1.02] transition-all duration-300 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center space-x-2">
                          <span className="w-4 h-4 border-2 border-[#011414] border-t-transparent rounded-full animate-spin" />
                          <span>TRANSMITTING...</span>
                        </span>
                      ) : (
                        <>
                          <span>DISPATCH TRANSMISSION</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
