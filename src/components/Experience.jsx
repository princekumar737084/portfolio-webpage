import { motion } from 'framer-motion';
import { Building2, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import SectionHeading from './ui/SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="03 // Professional Experience"
          title="Industrial Career"
          highlight="Timeline"
          subtitle="Progressive hands-on engineering experience spanning press maintenance, control panel engineering, laser welding & HV testing robotics, and heavy forging press automation."
        />

        <div className="relative">
          {/* Vertical Spine Line */}
          <div
            className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2"
            style={{
              background:
                'linear-gradient(to bottom, transparent, var(--accent-cyan) 12%, var(--accent-blue) 88%, transparent)',
              opacity: 0.45,
            }}
          />
          <div
            className="md:hidden absolute left-4 top-4 bottom-4 w-px"
            style={{
              background:
                'linear-gradient(to bottom, transparent, var(--accent-cyan) 12%, var(--accent-blue) 88%, transparent)',
              opacity: 0.45,
            }}
          />

          <div className="space-y-8 md:space-y-12">
            {EXPERIENCES.map((exp, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-start"
                >
                  {/* Timeline Node Marker */}
                  <div
                    className={`absolute top-6 z-10 flex items-center justify-center w-8 h-8 rounded-full border-2 shadow-md ${
                      'left-0 md:left-1/2 md:-translate-x-1/2'
                    }`}
                    style={{
                      background: 'var(--bg-base)',
                      borderColor: index === 0 ? 'var(--accent-cyan)' : 'var(--accent-blue)',
                    }}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${index === 0 ? 'animate-pulse' : ''}`}
                      style={{
                        backgroundColor: index === 0 ? 'var(--accent-cyan)' : 'var(--accent-blue)',
                      }}
                    />
                  </div>

                  {/* Card Column — alternates left/right on desktop */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -28 : 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className={`pl-12 md:pl-0 ${
                      isLeft ? 'md:col-start-1 md:pr-4' : 'md:col-start-2 md:pl-4'
                    }`}
                  >
                    <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span
                          className="inline-flex items-center px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest border"
                          style={{
                            color: index === 0 ? 'var(--accent-cyan)' : 'var(--accent-blue)',
                            background:
                              index === 0 ? 'var(--accent-cyan-soft)' : 'var(--accent-blue-soft)',
                            borderColor:
                              index === 0 ? 'var(--border-accent)' : 'rgba(59,130,246,0.32)',
                          }}
                        >
                          {exp.badge}
                        </span>
                        <span
                          className="font-mono text-[10px] uppercase tracking-widest"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {exp.tag}
                        </span>
                      </div>

                      <h3
                        className="font-display text-xl font-bold leading-snug"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {exp.role}
                      </h3>
                      <div
                        className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium"
                        style={{ color: 'var(--accent-cyan)' }}
                      >
                        <Building2 className="w-4 h-4 shrink-0" />
                        <span>{exp.company}</span>
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            <CheckCircle2
                              className="w-4 h-4 shrink-0 mt-0.5"
                              style={{ color: 'var(--accent-cyan)' }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
