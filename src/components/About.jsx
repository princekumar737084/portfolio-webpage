import {
  Activity,
  Bot,
  Cpu,
  Factory,
  Monitor,
  Wrench,
} from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from '../data/portfolioData';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

const ICON_MAP = {
  cpu: Cpu,
  monitor: Monitor,
  bot: Bot,
  activity: Activity,
  factory: Factory,
  wrench: Wrench,
};

export default function About() {
  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="01 // About Me"
          title="Engineering Reliable"
          highlight="Industrial Automation"
          subtitle="Focused on building responsive, maintainable, and safety-interlocked automation systems across heavy forging, robotics, testing, and manufacturing production lines."
        />

        {/* Intro Summary Banner */}
        <GlassCard hover={false} className="p-6 sm:p-8 lg:p-10 mb-10 border" delay={0.05}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div
                className="font-mono text-xs uppercase tracking-widest mb-3"
                style={{ color: 'var(--accent-cyan)' }}
              >
                Professional Overview
              </div>
              <p
                className="text-base sm:text-lg leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                I am <strong style={{ color: 'var(--text-primary)' }}>{PERSONAL_INFO.name}</strong>,
                an <strong style={{ color: 'var(--text-primary)' }}>Automation Engineer</strong> currently
                working at <strong style={{ color: 'var(--text-primary)' }}>{PERSONAL_INFO.currentCompany}</strong>.
                With <strong style={{ color: 'var(--text-primary)' }}>3+ years of industrial automation experience</strong>,
                my work spans PLC programming and troubleshooting, HMI and SCADA screen development,
                industrial robot teaching, servo drive control systems, panel wiring diagnostics, and
                production line breakdown handling.
              </p>
              <p
                className="mt-4 text-sm sm:text-base leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                From 6000-ton forging press synchronization and induction billet heating to 96-program
                laser welding cells and Delta SCARA high-voltage testing stations, I bring practical
                shop-floor problem solving together with structured control engineering.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-3">
              {[
                { label: 'Experience', value: '3+ Years' },
                { label: 'PLC Platforms', value: '3 Major' },
                { label: 'Robot Brands', value: 'ABB · Yaskawa · Delta' },
                { label: 'Location', value: 'India' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl p-4 border"
                  style={{
                    background: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div
                    className="font-mono text-[10px] uppercase tracking-wider"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {stat.label}
                  </div>
                  <div
                    className="font-display text-sm sm:text-base font-bold mt-1 leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Core Focus Capabilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ABOUT_HIGHLIGHTS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Cpu;
            return (
              <GlassCard key={item.code} delay={idx * 0.06} className="p-6 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center border"
                    style={{
                      background: 'var(--accent-cyan-soft)',
                      borderColor: 'var(--border-accent)',
                      color: 'var(--accent-cyan)',
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className="font-mono text-[10px] tracking-widest uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.code}
                  </span>
                </div>
                <h3
                  className="font-display text-lg font-semibold leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.title}
                </h3>
                <p
                  className="mt-2.5 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.description}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
