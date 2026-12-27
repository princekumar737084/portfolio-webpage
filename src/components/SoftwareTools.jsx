import { motion } from 'framer-motion';
import { SOFTWARE_TOOLS } from '../data/portfolioData';
import SectionHeading from './ui/SectionHeading';

export default function SoftwareTools() {
  return (
    <section id="tools" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="06 // Software & Tools"
          title="Engineering Platforms &"
          highlight="Ecosystems"
          subtitle="Industrial programming suites, HMI editors, robotics controllers, and enterprise maintenance platforms used in daily operations."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {SOFTWARE_TOOLS.map((tool, idx) => {
            const isCyan = idx % 2 === 0;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: idx * 0.04, duration: 0.4 }}
                whileHover={{ y: -4 }}
                className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col items-center text-center group"
              >
                {/* Technical Monogram Badge */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center border mb-4 transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background: isCyan
                      ? 'linear-gradient(135deg, rgba(6,182,212,0.18), rgba(37,99,235,0.12))'
                      : 'linear-gradient(135deg, rgba(37,99,235,0.18), rgba(6,182,212,0.12))',
                    borderColor: isCyan
                      ? 'var(--border-accent)'
                      : 'rgba(59,130,246,0.35)',
                  }}
                >
                  <span
                    className="font-mono text-sm font-bold tracking-tight"
                    style={{
                      color: isCyan ? 'var(--accent-cyan)' : 'var(--accent-blue)',
                    }}
                  >
                    {tool.short}
                  </span>
                </div>

                <h3
                  className="font-display text-sm font-semibold leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {tool.name}
                </h3>
                <span
                  className="mt-1.5 font-mono text-[10px] uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {tool.category}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
