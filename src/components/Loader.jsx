import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Loader({ onComplete }) {
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(true);

  const messages = [
    'INITIALIZING PLC RUNTIME...',
    'LOADING HMI / SCADA INTERFACE...',
    'SYSTEM READY — LAUNCHING PORTFOLIO',
  ];

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 320);
    const t2 = setTimeout(() => setStep(2), 680);
    const t3 = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 1050);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeInOut' } }}
          className="fixed inset-0 z-100 flex flex-col items-center justify-center px-6"
          style={{ background: '#040812' }}
        >
          {/* Animated Logo Mark */}
          <div className="relative flex items-center justify-center mb-7">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
              className="w-24 h-24 rounded-full border-2 border-dashed border-cyan-400/35"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
              className="absolute w-18 h-18 rounded-full border border-blue-500/45"
            />
            <span className="absolute font-display text-2xl font-bold tracking-tight text-cyan-300">
              {PERSONAL_INFO.initials}
            </span>
          </div>

          <div className="font-display text-xl font-semibold text-slate-100 tracking-wide">
            {PERSONAL_INFO.name}
          </div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-400/90 mt-1">
            Automation Engineering
          </div>

          {/* Progress Bar */}
          <div className="mt-6 w-64 h-1 rounded-full bg-slate-800/90 overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #2563eb 0%, #22d3ee 100%)',
              }}
            />
          </div>

          <div className="mt-3 font-mono text-[11px] text-slate-400 h-4">
            {messages[step]}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
