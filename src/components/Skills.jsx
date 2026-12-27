import { Bot, Cpu, Layers, Monitor } from 'lucide-react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

const ICON_MAP = {
  cpu: Cpu,
  monitor: Monitor,
  bot: Bot,
  layers: Layers,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="02 // Technical Skills"
          title="Automation Stack &"
          highlight="Core Competencies"
          subtitle="Hands-on capabilities across industrial PLC platforms, HMI/SCADA suites, multi-axis & SCARA robotics, control hardware, and plant maintenance tools."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Cpu;
            const isCyan = category.accent === 'cyan';

            return (
              <GlassCard
                key={category.id}
                delay={idx * 0.08}
                className="p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Top Subtle Accent Stripe */}
                <div
                  className="absolute inset-x-0 top-0 h-0.5"
                  style={{
                    background: isCyan
                      ? 'linear-gradient(90deg, transparent, var(--accent-cyan), transparent)'
                      : 'linear-gradient(90deg, transparent, var(--accent-blue), transparent)',
                  }}
                />

                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center border shrink-0"
                        style={{
                          background: isCyan
                            ? 'var(--accent-cyan-soft)'
                            : 'var(--accent-blue-soft)',
                          borderColor: isCyan
                            ? 'var(--border-accent)'
                            : 'rgba(59,130,246,0.35)',
                          color: isCyan ? 'var(--accent-cyan)' : 'var(--accent-blue)',
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span
                          className="font-mono text-[10px] uppercase tracking-widest"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {category.code}
                        </span>
                        <h3
                          className="font-display text-xl font-bold leading-tight"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {category.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p
                    className="text-sm leading-relaxed mb-6"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {category.description}
                  </p>

                  {/* Skill Badges — intentionally NO invented percentages or ratings */}
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill, sIdx) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.92 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ delay: sIdx * 0.03, duration: 0.3 }}
                        whileHover={{ y: -2 }}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-medium border transition-colors"
                        style={{
                          background: 'var(--bg-elevated)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: isCyan
                              ? 'var(--accent-cyan)'
                              : 'var(--accent-blue)',
                          }}
                        />
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
