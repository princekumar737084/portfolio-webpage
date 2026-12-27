// Animated PLC Ladder Logic Schematic Background
// Renders subtle industrial power rails, NO/NC contacts, coils, and traveling energized signal pulses.
export default function LadderLogicBg({ className = '' }) {
  return (
    <div
      className={`pointer-events-none select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        className="w-full h-full opacity-90"
        viewBox="0 0 1440 860"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="railFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--ladder-stroke)" stopOpacity="0" />
            <stop offset="18%" stopColor="var(--ladder-stroke)" stopOpacity="1" />
            <stop offset="82%" stopColor="var(--ladder-stroke)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--ladder-stroke)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="rungGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--ladder-pulse)" stopOpacity="0.1" />
            <stop offset="50%" stopColor="var(--ladder-pulse)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--ladder-pulse)" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Left & Right Vertical Power Rails */}
        <line x1="72" y1="0" x2="72" y2="860" stroke="url(#railFade)" strokeWidth="2" />
        <line x1="1368" y1="0" x2="1368" y2="860" stroke="url(#railFade)" strokeWidth="2" />

        {/* RUNG 001 — Start / Interlock / Press Ready */}
        <g stroke="var(--ladder-stroke)" strokeWidth="1.4">
          <path d="M72 130 H240 M260 130 H520 M540 130 H820 M860 130 H1160 M1204 130 H1368" />
          {/* NO Contact X0 */}
          <line x1="240" y1="112" x2="240" y2="148" />
          <line x1="260" y1="112" x2="260" y2="148" />
          {/* NC Contact X1 */}
          <line x1="520" y1="112" x2="520" y2="148" />
          <line x1="540" y1="112" x2="540" y2="148" />
          <line x1="516" y1="144" x2="544" y2="116" />
          {/* Timer Block TON */}
          <rect x="820" y="106" width="40" height="48" rx="4" />
          {/* Output Coil Y0 */}
          <path d="M1170 112 A20 20 0 0 0 1170 148" />
          <path d="M1194 112 A20 20 0 0 1 1194 148" />
          {/* Branch latch */}
          <path d="M150 130 V184 H240 M260 184 H350 V130" />
          <line x1="240" y1="170" x2="240" y2="198" />
          <line x1="260" y1="170" x2="260" y2="198" />
        </g>
        <path
          d="M72 130 H1368"
          stroke="url(#rungGlow)"
          strokeWidth="2"
          className="plc-signal"
          style={{ animationDelay: '0s' }}
        />
        <g
          fill="var(--ladder-stroke)"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
          letterSpacing="0.08em"
        >
          <text x="86" y="120">R001</text>
          <text x="234" y="102">X000</text>
          <text x="514" y="102">X001</text>
          <text x="828" y="134">TON</text>
          <text x="1168" y="102">Y000</text>
        </g>

        {/* RUNG 002 — Robot Sync & Pyrometer Gate */}
        <g stroke="var(--ladder-stroke)" strokeWidth="1.4" opacity="0.85">
          <path d="M72 340 H310 M330 340 H640 M720 340 H1020 M1040 340 H1210 M1254 340 H1368" />
          <line x1="310" y1="322" x2="310" y2="358" />
          <line x1="330" y1="322" x2="330" y2="358" />
          <rect x="640" y="314" width="80" height="52" rx="4" />
          <line x1="1020" y1="322" x2="1020" y2="358" />
          <line x1="1040" y1="322" x2="1040" y2="358" />
          <path d="M1220 322 A20 20 0 0 0 1220 358" />
          <path d="M1244 322 A20 20 0 0 1 1244 358" />
        </g>
        <path
          d="M72 340 H1368"
          stroke="url(#rungGlow)"
          strokeWidth="2"
          className="plc-signal-slow"
          style={{ animationDelay: '2.1s' }}
        />
        <g
          fill="var(--ladder-stroke)"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
          letterSpacing="0.08em"
        >
          <text x="86" y="330">R002</text>
          <text x="302" y="312">M100</text>
          <text x="652" y="344">CMP &gt;=</text>
          <text x="1014" y="312">M104</text>
          <text x="1218" y="312">Y012</text>
        </g>

        {/* RUNG 003 — Safety Curtain & Auto Cycle */}
        <g stroke="var(--ladder-stroke)" strokeWidth="1.4" opacity="0.72">
          <path d="M72 560 H200 M220 560 H460 M480 560 H790 M810 560 H1090 M1134 560 H1368" />
          <line x1="200" y1="542" x2="200" y2="578" />
          <line x1="220" y1="542" x2="220" y2="578" />
          <line x1="460" y1="542" x2="460" y2="578" />
          <line x1="480" y1="542" x2="480" y2="578" />
          <line x1="790" y1="542" x2="790" y2="578" />
          <line x1="810" y1="542" x2="810" y2="578" />
          <line x1="786" y1="574" x2="814" y2="546" />
          <path d="M1100 542 A20 20 0 0 0 1100 578" />
          <path d="M1124 542 A20 20 0 0 1 1124 578" />
        </g>
        <path
          d="M72 560 H1368"
          stroke="url(#rungGlow)"
          strokeWidth="2"
          className="plc-signal"
          style={{ animationDelay: '3.6s' }}
        />
        <g
          fill="var(--ladder-stroke)"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
          letterSpacing="0.08em"
        >
          <text x="86" y="550">R003</text>
          <text x="195" y="532">I0.0</text>
          <text x="456" y="532">I0.4</text>
          <text x="784" y="532">E-STOP</text>
          <text x="1097" y="532">Q0.2</text>
        </g>

        {/* RUNG 004 — Conveyor / Clamp Release */}
        <g stroke="var(--ladder-stroke)" strokeWidth="1.4" opacity="0.6">
          <path d="M72 740 H390 M470 740 H940 M960 740 H1200 M1244 740 H1368" />
          <rect x="390" y="716" width="80" height="48" rx="4" />
          <line x1="940" y1="722" x2="940" y2="758" />
          <line x1="960" y1="722" x2="960" y2="758" />
          <path d="M1210 722 A20 20 0 0 0 1210 758" />
          <path d="M1234 722 A20 20 0 0 1 1234 758" />
        </g>
        <path
          d="M72 740 H1368"
          stroke="url(#rungGlow)"
          strokeWidth="1.8"
          className="plc-signal-slow"
          style={{ animationDelay: '1.2s' }}
        />
        <g
          fill="var(--ladder-stroke)"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
          letterSpacing="0.08em"
        >
          <text x="86" y="730">R004</text>
          <text x="405" y="744">CTU 22</text>
          <text x="933" y="712">OK_SIG</text>
          <text x="1208" y="712">Y024</text>
        </g>
      </svg>
    </div>
  );
}
