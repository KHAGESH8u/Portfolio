import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle, ArrowRight, MessageSquare, Github, Linkedin, Phone, MapPin, Shield } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { HERO_DATA } from '../../data/portfolioData';
import { submitWeb3FormsInquiry } from '../../utils/web3forms';

export const ContactSection: React.FC = () => {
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
    <section id="contact" className="relative w-full min-h-screen snap-start flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pointer-events-auto">
      {/* Background ambient lighting */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      <SectionHeader
        badge="CONTACT"
        title="Terminal // Transmission"
        subtitle="Direct neural uplink for research collaborations, autonomous systems architecture, and technical advisory."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Direct Contact Info & Availability */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="rounded-2xl bg-slate-950/80 backdrop-blur-2xl border border-white/10 p-8 shadow-xl">
            <h3 className="text-xl font-bold text-white tracking-tight flex items-center space-x-3 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{HERO_DATA.fullName}</span>
            </h3>
            <p className="text-xs font-mono text-cyan-400 mb-6 flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{HERO_DATA.location}</span>
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    DIRECT EMAIL
                  </div>
                  <a
                    href={`mailto:${HERO_DATA.email}`}
                    className="text-sm font-medium text-slate-200 hover:text-cyan-400 transition-colors mt-0.5 block"
                  >
                    {HERO_DATA.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    PHONE
                  </div>
                  <a
                    href={`tel:${HERO_DATA.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-medium text-slate-200 hover:text-emerald-400 transition-colors mt-0.5 block"
                  >
                    {HERO_DATA.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    GITHUB
                  </div>
                  <a
                    href={HERO_DATA.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-slate-200 hover:text-purple-400 transition-colors mt-0.5 block"
                  >
                    @KHAGESH8u
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    LINKEDIN
                  </div>
                  <a
                    href={HERO_DATA.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-slate-200 hover:text-blue-400 transition-colors mt-0.5 block"
                  >
                    in/khagesh-gajarushi
                  </a>
                </div>
              </div>
            </div>

            {/* Quick action button for secure email */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <a
                href={`mailto:${HERO_DATA.email}?subject=Transmission%20Initiative`}
                className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(0,242,254,0.15)]"
              >
                <Shield className="w-4 h-4 text-cyan-400" />
                <span>SECURE EMAIL</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Minimalist Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          className="lg:col-span-7"
        >
          <div className="rounded-2xl bg-slate-950/80 backdrop-blur-2xl border border-white/10 p-8 shadow-2xl relative overflow-hidden">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 border border-cyan-400 mx-auto flex items-center justify-center text-cyan-300 shadow-[0_0_30px_rgba(0,242,254,0.4)]">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold text-white tracking-tight">
                  TRANSMISSION RECEIVED // I will respond shortly.
                </h4>
                <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out. I have received your message and will review it promptly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2.5 rounded-xl font-mono text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 transition-colors"
                >
                  Send Another Message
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
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Mercer"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-600 transition-colors"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex.mercer@neural-labs.ai"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-600 transition-colors"
                    />
                  </div>
                </div>

                {/* Inquiry Type */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Inquiry Topic
                  </label>
                  <input
                    type="text"
                    placeholder="Role Opportunity, Project Collaboration, or General Inquiry"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-600 transition-colors"
                  />
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Your Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Hello Khagesh, I came across your portfolio and wanted to reach out regarding..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-sm text-white placeholder-slate-600 transition-colors resize-none"
                  />
                </div>

                {submitError && (
                  <div className="p-4 rounded-xl bg-red-950/60 border border-red-500/40 text-sm text-red-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <span>{submitError}</span>
                    <a
                      href={`mailto:${HERO_DATA.email}`}
                      className="font-mono text-xs uppercase text-cyan-300 underline hover:text-cyan-200 shrink-0"
                    >
                      Open in Email Client
                    </a>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full group py-4 px-6 rounded-xl font-mono text-xs font-bold tracking-wider text-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 hover:from-cyan-300 hover:to-purple-400 transition-all duration-300 shadow-[0_0_25px_rgba(0,242,254,0.35)] hover:shadow-[0_0_35px_rgba(0,242,254,0.6)] flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="flex items-center space-x-2">
                      <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>TRANSMITTING...</span>
                    </span>
                  ) : (
                    <>
                      <MessageSquare className="w-4 h-4" />
                      <span>Send Message</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
