import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WorkflowDiagram({ steps, compact = false }) {
  return (
    <div className="w-full">
      <div
        className={`flex flex-col ${
          compact ? 'sm:flex-row' : 'md:flex-row'
        } items-stretch justify-between gap-2`}
      >
        {steps.map((node, index) => (
          <div
            key={node.step}
            className={`flex ${
              compact ? 'flex-col sm:flex-row' : 'flex-col md:flex-row'
            } items-center flex-1 min-w-0 gap-2`}
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: index * 0.06, duration: 0.35 }}
              className="w-full h-full rounded-xl border px-3 py-2.5 text-center sm:text-left transition-colors"
              style={{
                background: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div
                className="font-mono text-[10px] tracking-widest font-semibold"
                style={{ color: 'var(--accent-cyan)' }}
              >
                STEP {node.step}
              </div>
              <div
                className="font-display text-xs sm:text-[13px] font-semibold mt-0.5 leading-snug"
                style={{ color: 'var(--text-primary)' }}
              >
                {node.label}
              </div>
              {!compact && node.detail && (
                <div
                  className="text-[11px] mt-1 leading-snug"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {node.detail}
                </div>
              )}
            </motion.div>

            {index < steps.length - 1 && (
              <>
                <ArrowRight
                  className={`hidden ${
                    compact ? 'sm:block' : 'md:block'
                  } w-4 h-4 shrink-0`}
                  style={{ color: 'var(--accent-cyan)' }}
                />
                <ChevronDown
                  className={`${
                    compact ? 'sm:hidden' : 'md:hidden'
                  } w-4 h-4 shrink-0`}
                  style={{ color: 'var(--accent-cyan)' }}
                />
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
