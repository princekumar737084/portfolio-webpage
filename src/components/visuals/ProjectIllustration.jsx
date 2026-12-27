import { motion } from 'framer-motion';

// Bespoke Industrial SCADA / CAD Schematic Illustrations for all 5 Featured Projects
export default function ProjectIllustration({ type, className = '' }) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden blueprint-grid select-none ${className}`}
      style={{
        background:
          'linear-gradient(145deg, #060f22 0%, #091834 55%, #050c1b 100%)',
      }}
    >
      {/* Subtle Top-Right Glow */}
      <div
        className="absolute -top-12 -right-12 w-44 h-44 rounded-full blur-3xl opacity-35 pointer-events-none"
        style={{ background: type === 'forging' ? '#f97316' : '#06b6d4' }}
      />
      <div
        className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full blur-3xl opacity-25 pointer-events-none"
        style={{ background: '#2563eb' }}
      />

      {type === 'forging' && <ForgingPressSVG />}
      {type === 'laser' && <LaserWeldingSVG />}
      {type === 'scara' && <ScaraHvTestSVG />}
      {type === 'cutting' && <CuttingStationSVG />}
      {type === 'hydraulic' && <HydraulicPressSVG />}
    </div>
  );
}

function ForgingPressSVG() {
  return (
    <svg viewBox="0 0 480 260" className="w-full h-full relative z-10" fill="none">
      {/* Induction Furnace Block */}
      <rect x="26" y="138" width="96" height="58" rx="6" fill="#0d1f3d" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="1.5" />
      <path d="M40 152 V182 M56 152 V182 M72 152 V182 M88 152 V182 M104 152 V182" stroke="#f97316" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.85" />
      {/* Heated Billet */}
      <motion.rect
        x="126"
        y="156"
        width="34"
        height="22"
        rx="4"
        fill="url(#billetHeat)"
        animate={{ x: [0, 32, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Conveyor Line */}
      <line x1="20" y1="200" x2="220" y2="200" stroke="#475569" strokeWidth="3" />
      {[34, 64, 94, 124, 154, 184, 210].map((cx) => (
        <circle key={cx} cx={cx} cy="206" r="4" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="1.5" />
      ))}
      {/* Optical Pyrometer Beam */}
      <rect x="132" y="64" width="38" height="22" rx="4" fill="#0f2547" stroke="#22d3ee" strokeWidth="1.5" />
      <line x1="151" y1="86" x2="151" y2="154" stroke="#22d3ee" strokeDasharray="4 4" strokeWidth="1.5" className="animate-laser" />
      <text x="108" y="54" fill="#fb923c" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">
        1250°C–1300°C
      </text>

      {/* 6-Axis Transfer Robot */}
      <path d="M226 218 H282 L274 198 H234 Z" fill="#132b52" stroke="#38bdf8" strokeWidth="1.5" />
      <motion.g
        animate={{ rotate: [-5, 9, -5] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '254px 198px' }}
      >
        <line x1="254" y1="198" x2="232" y2="128" stroke="#22d3ee" strokeWidth="9" strokeLinecap="round" strokeOpacity="0.85" />
        <line x1="232" y1="128" x2="314" y2="108" stroke="#3b82f6" strokeWidth="7" strokeLinecap="round" />
        <circle cx="254" cy="198" r="7" fill="#060f22" stroke="#22d3ee" strokeWidth="2" />
        <circle cx="232" cy="128" r="7" fill="#060f22" stroke="#22d3ee" strokeWidth="2" />
        <circle cx="314" cy="108" r="5" fill="#060f22" stroke="#60a5fa" strokeWidth="2" />
      </motion.g>

      {/* 6000-Ton Forging Press */}
      <rect x="336" y="42" width="114" height="176" rx="8" fill="#0b1a36" stroke="#60a5fa" strokeOpacity="0.65" strokeWidth="2" />
      <rect x="352" y="56" width="82" height="32" rx="4" fill="#1e3a5f" stroke="#22d3ee" strokeWidth="1.4" />
      <motion.rect
        x="358"
        y="92"
        width="70"
        height="42"
        rx="4"
        fill="#1d4ed8"
        fillOpacity="0.35"
        stroke="#38bdf8"
        strokeWidth="1.5"
        animate={{ y: [0, 26, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Press Die Stages */}
      <rect x="352" y="168" width="24" height="18" rx="2" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
      <rect x="381" y="168" width="24" height="18" rx="2" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
      <rect x="410" y="168" width="24" height="18" rx="2" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
      <text x="348" y="205" fill="#22d3ee" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
        6000T PRESS
      </text>
      <text x="28" y="232" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
        INDUCTION HEAT
      </text>
      <text x="220" y="240" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
        ROBOT SYNC
      </text>

      <defs>
        <linearGradient id="billetHeat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="55%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#facc15" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function LaserWeldingSVG() {
  return (
    <svg viewBox="0 0 480 260" className="w-full h-full relative z-10" fill="none">
      {/* Safety Enclosure Frame */}
      <rect x="26" y="28" width="428" height="204" rx="10" stroke="#38bdf8" strokeOpacity="0.28" strokeDasharray="6 4" strokeWidth="1.5" />

      {/* Laser Power Source & Chiller Cabinet */}
      <rect x="46" y="76" width="84" height="132" rx="6" fill="#0d1f3d" stroke="#3b82f6" strokeOpacity="0.7" strokeWidth="1.5" />
      <rect x="58" y="92" width="60" height="26" rx="3" fill="#062038" stroke="#22d3ee" strokeWidth="1.2" />
      <text x="66" y="109" fill="#22d3ee" fontFamily="JetBrains Mono, monospace" fontSize="9">LASER ON</text>
      {[134, 146, 158, 170, 182].map((y) => (
        <line key={y} x1="60" y1={y} x2="116" y2={y} stroke="#38bdf8" strokeOpacity="0.35" strokeWidth="2" />
      ))}
      <text x="58" y="224" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9">SRC &amp; CHILLER</text>

      {/* Fiber Cable to Robot */}
      <path d="M130 105 C175 105, 172 62, 240 72" stroke="#22d3ee" strokeWidth="2" strokeDasharray="5 3" strokeOpacity="0.8" />

      {/* Welding Robot */}
      <path d="M210 208 H274 L264 188 H220 Z" fill="#132b52" stroke="#38bdf8" strokeWidth="1.5" />
      <line x1="242" y1="188" x2="218" y2="118" stroke="#3b82f6" strokeWidth="9" strokeLinecap="round" />
      <line x1="218" y1="118" x2="318" y2="108" stroke="#22d3ee" strokeWidth="7" strokeLinecap="round" />
      <circle cx="242" cy="188" r="7" fill="#060f22" stroke="#22d3ee" strokeWidth="2" />
      <circle cx="218" cy="118" r="7" fill="#060f22" stroke="#22d3ee" strokeWidth="2" />
      {/* Laser Head + Active Beam */}
      <rect x="314" y="102" width="16" height="30" rx="3" fill="#1e3a5f" stroke="#22d3ee" strokeWidth="1.5" />
      <line x1="322" y1="132" x2="348" y2="174" stroke="#22d3ee" strokeWidth="2.8" className="animate-laser" />
      <motion.circle
        cx="348"
        cy="174"
        r="10"
        fill="#22d3ee"
        fillOpacity="0.4"
        animate={{ scale: [0.7, 1.4, 0.7], opacity: [0.85, 0.3, 0.85] }}
        transition={{ duration: 1.1, repeat: Infinity }}
      />
      <circle cx="348" cy="174" r="3.5" fill="#e0f2fe" />

      {/* Wire Feeder Unit */}
      <circle cx="394" cy="84" r="22" fill="#0d1f3d" stroke="#60a5fa" strokeWidth="1.6" />
      <circle cx="394" cy="84" r="8" stroke="#22d3ee" strokeWidth="1.4" />
      <path d="M376 98 L348 168" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
      <text x="364" y="54" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9">WIRE FEED</text>

      {/* Fixture Table */}
      <rect x="298" y="176" width="114" height="14" rx="3" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.5" />
      <rect x="328" y="164" width="54" height="12" rx="2" fill="#334155" stroke="#22d3ee" strokeWidth="1.2" />
      <text x="306" y="210" fill="#22d3ee" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
        96 PART PROGS
      </text>
    </svg>
  );
}

function ScaraHvTestSVG() {
  const testPoints = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 11; col++) {
      testPoints.push({ x: 96 + col * 28, y: 174 + row * 24, idx: row * 11 + col });
    }
  }
  return (
    <svg viewBox="0 0 480 260" className="w-full h-full relative z-10" fill="none">
      {/* SCARA Base Pillar */}
      <rect x="52" y="52" width="44" height="162" rx="8" fill="#0d1f3d" stroke="#3b82f6" strokeWidth="1.6" />
      <rect x="44" y="198" width="60" height="22" rx="4" fill="#132b52" stroke="#22d3ee" strokeWidth="1.4" />

      {/* SCARA Horizontal Dual Arm */}
      <motion.g
        animate={{ x: [0, 38, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="74" y="68" width="144" height="24" rx="12" fill="#163059" stroke="#22d3ee" strokeWidth="1.8" />
        <rect x="200" y="72" width="102" height="18" rx="9" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.6" />
        {/* Z-Axis HV Test Probe */}
        <line x1="290" y1="90" x2="290" y2="152" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" />
        <polygon points="284,152 296,152 290,166" fill="#22d3ee" />
        <circle cx="290" cy="166" r="8" stroke="#22d3ee" strokeOpacity="0.6" strokeWidth="1.5" className="animate-pulse-ring" />
      </motion.g>

      {/* Pneumatic Clamp Cylinders */}
      <rect x="64" y="156" width="18" height="58" rx="3" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.4" />
      <rect x="406" y="156" width="18" height="58" rx="3" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.4" />

      {/* Test Fixture Plate */}
      <rect x="82" y="156" width="324" height="60" rx="6" fill="#0b1a36" stroke="#38bdf8" strokeOpacity="0.65" strokeWidth="1.6" />
      {/* 22 Testing Points Grid (2x11) */}
      {testPoints.map((pt) => (
        <motion.circle
          key={pt.idx}
          cx={pt.x}
          cy={pt.y}
          r="5"
          fill="#062038"
          stroke="#22d3ee"
          strokeWidth="1.4"
          animate={{ fill: ['#062038', '#22d3ee', '#062038'] }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            delay: pt.idx * 0.14,
          }}
        />
      ))}

      {/* Status Badges */}
      <rect x="290" y="28" width="146" height="28" rx="6" fill="#062a33" stroke="#22d3ee" strokeWidth="1.2" />
      <text x="304" y="46" fill="#22d3ee" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
        DRA STUDIO · 22 PTS
      </text>
      <text x="166" y="236" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
        CONTINUITY &amp; HV TEST → OK SIGNAL
      </text>
    </svg>
  );
}

function CuttingStationSVG() {
  return (
    <svg viewBox="0 0 480 260" className="w-full h-full relative z-10" fill="none">
      {/* Conveyor & Sensor Detection */}
      <rect x="22" y="152" width="128" height="16" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
      {[34, 58, 82, 106, 130].map((cx) => (
        <circle key={cx} cx={cx} cy="160" r="4" fill="#0b1a36" stroke="#60a5fa" strokeWidth="1.2" />
      ))}
      <motion.rect
        x="34"
        y="134"
        width="34"
        height="16"
        rx="3"
        fill="#0ea5e9"
        fillOpacity="0.45"
        stroke="#22d3ee"
        strokeWidth="1.4"
        animate={{ x: [0, 56, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Photo Sensor Gate */}
      <rect x="116" y="102" width="14" height="32" rx="3" fill="#0f2547" stroke="#22d3ee" strokeWidth="1.4" />
      <line x1="123" y1="134" x2="123" y2="152" stroke="#22d3ee" strokeDasharray="3 3" strokeWidth="1.6" />
      <text x="26" y="192" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9">PART DETECT</text>

      {/* Robot Pickup */}
      <path d="M168 206 H216 L208 188 H176 Z" fill="#132b52" stroke="#38bdf8" strokeWidth="1.4" />
      <motion.g
        animate={{ rotate: [-6, 10, -6] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '192px 188px' }}
      >
        <line x1="192" y1="188" x2="180" y2="120" stroke="#3b82f6" strokeWidth="8" strokeLinecap="round" />
        <line x1="180" y1="120" x2="254" y2="104" stroke="#22d3ee" strokeWidth="6" strokeLinecap="round" />
        <circle cx="192" cy="188" r="6" fill="#060f22" stroke="#22d3ee" strokeWidth="2" />
        <circle cx="180" cy="120" r="6" fill="#060f22" stroke="#22d3ee" strokeWidth="2" />
      </motion.g>

      {/* Bending Station */}
      <rect x="262" y="104" width="60" height="84" rx="6" fill="#0d1f3d" stroke="#60a5fa" strokeWidth="1.5" />
      <path d="M276 156 L292 134 L308 156" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="269" y="206" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9">BENDING</text>

      {/* Cutting & Deburring */}
      <rect x="336" y="104" width="58" height="84" rx="6" fill="#0d1f3d" stroke="#22d3ee" strokeWidth="1.5" />
      <motion.circle
        cx="365"
        cy="144"
        r="16"
        stroke="#22d3ee"
        strokeWidth="2"
        strokeDasharray="6 4"
        animate={{ rotate: 360 }}
        transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '365px 144px' }}
      />
      <text x="338" y="206" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9">CUT/DEBUR</text>

      {/* Flange Fitting Station */}
      <rect x="406" y="104" width="52" height="84" rx="6" fill="#0d1f3d" stroke="#3b82f6" strokeWidth="1.5" />
      <rect x="418" y="138" width="28" height="14" rx="3" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.4" />
      <text x="410" y="206" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9">FLANGE</text>

      {/* Sync Flow Header */}
      <path d="M84 62 H432" stroke="#22d3ee" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 6" />
      <text x="180" y="50" fill="#22d3ee" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
        CONVEYOR → BEND → CUT → FLANGE
      </text>
    </svg>
  );
}

function HydraulicPressSVG() {
  return (
    <svg viewBox="0 0 480 260" className="w-full h-full relative z-10" fill="none">
      {/* Hydraulic Manifold Pipes */}
      <path d="M68 186 V96 H190 M190 96 V152 M290 152 V96 H412 V186" stroke="#38bdf8" strokeWidth="4" strokeOpacity="0.65" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M68 186 V96 H190 M290 152 V96 H412 V186" stroke="#22d3ee" strokeWidth="2" className="plc-signal" />

      {/* Analog Pressure Gauges */}
      {[108, 372].map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy="96" r="24" fill="#060f22" stroke="#22d3ee" strokeWidth="2" />
          <path d={`M${cx - 14} 102 A15 15 0 1 1 ${cx + 14} 102`} stroke="#3b82f6" strokeWidth="2" strokeOpacity="0.6" />
          <motion.line
            x1={cx}
            y1="96"
            x2={cx + 10}
            y2="84"
            stroke="#22d3ee"
            strokeWidth="2.2"
            strokeLinecap="round"
            animate={{ rotate: i === 0 ? [-18, 28, -18] : [-10, 18, -10] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: `${cx}px 96px` }}
          />
          <circle cx={cx} cy="96" r="3" fill="#e0f2fe" />
        </g>
      ))}

      {/* Central Hydraulic Cylinder & Press */}
      <rect x="200" y="34" width="80" height="106" rx="6" fill="#0d1f3d" stroke="#60a5fa" strokeWidth="2" />
      <motion.rect
        x="212"
        y="128"
        width="56"
        height="42"
        rx="4"
        fill="#1e3a8a"
        fillOpacity="0.55"
        stroke="#22d3ee"
        strokeWidth="1.6"
        animate={{ y: [0, 22, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <rect x="172" y="198" width="136" height="18" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />

      {/* Solenoid Valve Blocks */}
      {[52, 396].map((x) => (
        <g key={x}>
          <rect x={x} y="168" width="32" height="36" rx="4" fill="#0f2547" stroke="#22d3ee" strokeWidth="1.5" />
          <line x1={x + 8} y1="186" x2={x + 24} y2="186" stroke="#60a5fa" strokeWidth="2" />
          <circle cx={x + 16} cy="176" r="2.5" fill="#22d3ee" />
        </g>
      ))}

      <text x="36" y="228" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9">SOLENOID A</text>
      <text x="380" y="228" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9">SOLENOID B</text>
      <text x="176" y="236" fill="#22d3ee" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
        PRESSURE &amp; VALVE DIAGNOSTICS
      </text>
    </svg>
  );
}
