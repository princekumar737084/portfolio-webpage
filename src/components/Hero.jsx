import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Briefcase, Download, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import LadderLogicBg from './visuals/LadderLogicBg';
import RobotArmVisual from './visuals/RobotArmVisual';

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden blueprint-grid"
    >
      {/* Animated PLC Ladder Logic Schematic Backdrop */}
      <LadderLogicBg className="absolute inset-0 w-full h-full" />

      {/* Atmospheric Depth Gradients */}
      <div
        className="pointer-events-none absolute -top-32 left-1/4 w-130 h-130 rounded-full blur-[120px] opacity-25 dark:opacity-20"
        style={{ background: 'var(--accent-blue)' }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/6 w-115 h-115 rounded-full blur-[120px] opacity-20 dark:opacity-15"
        style={{ background: 'var(--accent-cyan)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Copy & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-mono tracking-wider uppercase mb-6"
              style={{
                background: 'var(--accent-cyan-soft)',
                borderColor: 'var(--border-accent)',
                color: 'var(--accent-cyan)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>{PERSONAL_INFO.experienceSummary}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-mono text-sm sm:text-base tracking-wide uppercase mb-2"
              style={{ color: 'var(--text-muted)' }}
            >
              Hello, I am
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-bold tracking-tight leading-[1.08]"
              style={{ color: 'var(--text-primary)' }}
            >
              {PERSONAL_INFO.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-semibold mt-3 leading-snug text-gradient"
            >
              {PERSONAL_INFO.headline}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-6 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PERSONAL_INFO.heroIntro}
            </motion.p>

            {/* Quick Facts Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm font-mono"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="w-4 h-4" style={{ color: 'var(--accent-cyan)' }} />
                {PERSONAL_INFO.currentCompany}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4" style={{ color: 'var(--accent-cyan)' }} />
                {PERSONAL_INFO.location}
              </span>
            </motion.div>

            {/* Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42 }}
              className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <a
                href={PERSONAL_INFO.cvFile}
                download={PERSONAL_INFO.cvDownloadName}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white shadow-lg transition-all duration-200 hover:scale-[1.03] hover:shadow-cyan-500/25"
                style={{
                  background: 'linear-gradient(120deg, #06b6d4 0%, #2563eb 100%)',
                }}
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>

              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm border glass-panel glass-panel-hover cursor-pointer transition-all hover:scale-[1.02]"
                style={{
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-accent)',
                }}
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4" style={{ color: 'var(--accent-cyan)' }} />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm border glass-panel glass-panel-hover cursor-pointer transition-all hover:scale-[1.02]"
                style={{
                  color: 'var(--text-secondary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <Mail className="w-4 h-4" style={{ color: 'var(--accent-cyan)' }} />
                <span>Contact Me</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column — Animated Robot & Profile Placeholder Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <RobotArmVisual />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.button
          type="button"
          onClick={() => scrollTo('about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          aria-label="Scroll to About section"
          className="hidden md:flex flex-col items-center gap-2 mx-auto mt-14 cursor-pointer group"
          style={{ color: 'var(--text-muted)' }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
            Scroll to explore
          </span>
          <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" style={{ color: 'var(--accent-cyan)' }} />
        </motion.button>
      </div>
    </section>
  );
}
