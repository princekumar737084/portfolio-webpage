import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

export default function Education() {
  return (
    <section id="education" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="05 // Education"
          title="Academic"
          highlight="Credentials"
          subtitle="Formal electrical and electronics engineering foundation supporting industrial automation, controls, and robotics execution."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EDUCATION.map((item, idx) => (
            <GlassCard key={item.id} delay={idx * 0.08} className="p-6 sm:p-7 flex flex-col">
              <div className="flex items-center justify-between mb-5">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center border"
                  style={{
                    background: 'var(--accent-blue-soft)',
                    borderColor: 'rgba(59,130,246,0.35)',
                    color: 'var(--accent-blue)',
                  }}
                >
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span
                  className="font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full border"
                  style={{
                    color: 'var(--accent-cyan)',
                    background: 'var(--accent-cyan-soft)',
                    borderColor: 'var(--border-accent)',
                  }}
                >
                  {item.code}
                </span>
              </div>

              <div
                className="font-mono text-[11px] uppercase tracking-wider mb-1.5"
                style={{ color: 'var(--text-muted)' }}
              >
                {item.level}
              </div>

              <h3
                className="font-display text-lg font-bold leading-snug"
                style={{ color: 'var(--text-primary)' }}
              >
                {item.degree}
              </h3>

              <p
                className="text-sm leading-relaxed mt-auto pt-3 border-t"
                style={{
                  color: 'var(--text-secondary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                {item.institution}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
