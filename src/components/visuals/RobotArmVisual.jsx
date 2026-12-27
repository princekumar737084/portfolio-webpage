import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

// Industrial Hero Visual combining a replaceable profile photo placeholder
// with an animated 6-axis robotic arm schematic and subtle SCADA frame.
export default function RobotArmVisual() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative w-full max-w-110 mx-auto">
      {/* Ambient Radial Halo */}
      <div
        className="absolute -inset-6 rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, var(--accent-cyan) 0%, var(--accent-blue) 45%, transparent 72%)',
        }}
      />

      {/* Main Glass Instrumentation Frame */}
      <div className="relative glass-panel rounded-3xl p-5 sm:p-6 overflow-hidden border" style={{ borderColor: 'var(--border-accent)' }}>
        {/* Corner CAD Brackets */}
        <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-cyan-400/70 rounded-tl-sm" />
        <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-cyan-400/70 rounded-tr-sm" />
        <span className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-blue-500/70 rounded-bl-sm" />
        <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-blue-500/70 rounded-br-sm" />

        {/* Frame Header Bar */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest" style={{ color: 'var(--accent-cyan)' }}>
              SYS.ONLINE // PLC_AUTO
            </span>
          </div>
          <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
            ID: PK-AE
          </span>
        </div>

        {/* Profile Photo Placeholder Container */}
        <div className="relative aspect-[4/4.2] w-full rounded-2xl overflow-hidden border blueprint-grid flex items-center justify-center" style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-elevated)' }}>
          {/* Subtle Scanline Effect */}
          <div
            className="absolute inset-x-0 h-20 opacity-20 pointer-events-none animate-scan"
            style={{
              background:
                'linear-gradient(to bottom, transparent, var(--accent-cyan), transparent)',
            }}
          />

          {!imgError ? (
            <img
              src={PERSONAL_INFO.profileImage}
              alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.title}`}
              className="w-full h-full object-cover object-top relative z-10"
              onError={() => setImgError(true)}
            />
          ) : (
            /* Engineered Placeholder when /profile.jpg is not yet added */
            <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-6 text-center">
              {/* Background Articulated 6-Axis Robot Arm SVG */}
              <svg
                viewBox="0 0 360 360"
                className="absolute inset-0 w-full h-full opacity-35"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Concentric Workspace Rings */}
                <circle cx="180" cy="180" r="145" stroke="var(--accent-cyan)" strokeOpacity="0.22" strokeDasharray="4 8" />
                <circle cx="180" cy="180" r="112" stroke="var(--accent-blue)" strokeOpacity="0.2" />
                {/* Axis Crosshairs */}
                <line x1="24" y1="180" x2="336" y2="180" stroke="var(--border-subtle)" strokeWidth="1" />
                <line x1="180" y1="24" x2="180" y2="336" stroke="var(--border-subtle)" strokeWidth="1" />

                {/* Base Pedestal */}
                <path d="M40 318 H130 L118 292 H52 Z" fill="var(--accent-blue)" fillOpacity="0.18" stroke="var(--accent-cyan)" strokeOpacity="0.45" strokeWidth="1.5" />
                <rect x="64" y="274" width="42" height="18" rx="4" fill="var(--accent-cyan)" fillOpacity="0.12" stroke="var(--accent-cyan)" strokeOpacity="0.45" strokeWidth="1.5" />

                {/* Animated 6-Axis Arm */}
                <motion.g
                  animate={{ rotate: [0, 3.5, -2, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: '85px 274px' }}
                >
                  {/* Lower Arm Link */}
                  <path d="M74 274 L108 142 L134 148 L98 274 Z" fill="var(--accent-blue)" fillOpacity="0.15" stroke="var(--accent-blue)" strokeOpacity="0.7" strokeWidth="1.5" />
                  <circle cx="85" cy="274" r="10" fill="var(--bg-elevated)" stroke="var(--accent-cyan)" strokeWidth="2" />

                  {/* Upper Arm Joint */}
                  <motion.g
                    animate={{ rotate: [0, -6, 3, 0] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: '122px 146px' }}
                  >
                    <path d="M122 134 L252 104 L256 124 L126 158 Z" fill="var(--accent-cyan)" fillOpacity="0.14" stroke="var(--accent-cyan)" strokeOpacity="0.75" strokeWidth="1.5" />
                    <circle cx="122" cy="146" r="11" fill="var(--bg-elevated)" stroke="var(--accent-cyan)" strokeWidth="2" />
                    <circle cx="254" cy="114" r="8" fill="var(--bg-elevated)" stroke="var(--accent-blue)" strokeWidth="2" />
                    {/* End Effector Gripper */}
                    <path d="M262 114 L294 128 M290 120 L306 114 M288 134 L304 140" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" />
                  </motion.g>
                </motion.g>
              </svg>

              {/* Center Monogram Ring */}
              <div className="relative flex items-center justify-center mb-4">
                <div className="absolute w-32 h-32 rounded-full border border-cyan-400/25 animate-pulse-ring" />
                <div
                  className="w-28 h-28 rounded-full flex items-center justify-center border-2 shadow-xl backdrop-blur-md"
                  style={{
                    background: 'linear-gradient(145deg, rgba(6,182,212,0.18), rgba(37,99,235,0.18))',
                    borderColor: 'var(--border-accent)',
                  }}
                >
                  <span className="font-display text-4xl font-bold tracking-tight text-gradient">
                    {PERSONAL_INFO.initials}
                  </span>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-mono backdrop-blur-md"
                style={{
                  background: 'var(--bg-surface-strong)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <Camera className="w-3.5 h-3.5" style={{ color: 'var(--accent-cyan)' }} />
                <span>Profile Photo Placeholder</span>
              </div>
              <p className="mt-2 text-[11px] font-mono max-w-57.5" style={{ color: 'var(--text-muted)' }}>
                Place image at <span style={{ color: 'var(--accent-cyan)' }}>public/profile.jpg</span> to display automatically
              </p>
            </div>
          )}
        </div>

        {/* Bottom Technical Readout Strip */}
        <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
          {[
            { label: 'DOMAIN', value: 'PLC / HMI' },
            { label: 'ROBOTICS', value: '6-AXIS & SCARA' },
            { label: 'EXP', value: '4+ YEARS' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl px-2 py-2.5 border"
              style={{
                background: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="font-mono text-[9px] tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>
                {item.label}
              </div>
              <div className="font-mono text-[11px] font-semibold mt-0.5 truncate" style={{ color: 'var(--text-primary)' }}>
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Status Chip — Bottom Left */}
      <motion.div
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.55 }}
        className="hidden sm:flex items-center gap-2.5 glass-panel px-3.5 py-2 rounded-xl absolute -left-6 bottom-20 animate-float-slow border"
        style={{ borderColor: 'var(--border-accent)' }}
      >
        <div className="w-2 h-2 rounded-full bg-cyan-400" />
        <div className="font-mono text-[11px] leading-tight">
          <div style={{ color: 'var(--text-primary)' }} className="font-semibold">
            {PERSONAL_INFO.currentCompany.split(' ')[0]} Forgings
          </div>
          <div style={{ color: 'var(--text-muted)' }}>Automation Eng.</div>
        </div>
      </motion.div>

      {/* Floating Status Chip — Top Right */}
      <motion.div
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.85, duration: 0.55 }}
        className="hidden sm:flex items-center gap-2 glass-panel px-3.5 py-2 rounded-xl absolute -right-4 top-20 border"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <span className="font-mono text-[11px] font-medium" style={{ color: 'var(--accent-cyan)' }}>
          ABB · YASKAWA · DELTA
        </span>
      </motion.div>
    </div>
  );
}
