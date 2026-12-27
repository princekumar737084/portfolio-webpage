// Single source of truth strictly sourced from Prince Kumar's provided CV details.
// Do not add unverified projects, certifications, ratings, or sensitive personal info.

export const PERSONAL_INFO = {
  name: 'Prince Kumar Singh',
  initials: 'PK',
  title: 'Automation Engineer',
  headline: 'Automation Engineer | PLC & Robotics Programmer',
  experienceSummary: '4+ Years in Industrial Automation',
  currentCompany: 'Ramkrishna Forgings Limited',
  location: 'Jamshedpur, India',
  email: 'princekumar737084@gmail.com',
  linkedin: 'https://linkedin.com/in/princekumarautomation',
  linkedinHandle: 'linkedin.com/in/princekumarautomation',
  cvFile: '/Prince-Kumar-CV.pdf',
  cvDownloadName: 'Prince-Kumar-Automation-Engineer-CV.pdf',
  profileImage: '/profile.jpg',
  heroIntro:
    'Industrial Automation Engineer with 4+ years of hands-on experience designing, programming, commissioning, and troubleshooting PLC control systems, HMI/SCADA interfaces, industrial robots, and automated manufacturing lines across forging, electrical, and press operations.',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'tools', label: 'Tools' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    code: 'SYS-01',
    title: 'PLC Programming & Troubleshooting',
    description:
      'Ladder logic development, diagnostics, and online fault-finding across Mitsubishi, Delta, and Siemens controllers.',
    icon: 'cpu',
  },
  {
    code: 'SYS-02',
    title: 'HMI & SCADA Development',
    description:
      'Operator interface design, alarm management, and production status visualization on GOT2000, KTP Basic Panels, DOPSoft, and WinCC.',
    icon: 'monitor',
  },
  {
    code: 'SYS-03',
    title: 'Industrial Robot Programming',
    description:
      'Teaching, cycle synchronization, and troubleshooting for ABB 6-Axis, Yaskawa 6-Axis, Delta 6-Axis, and Delta SCARA robots.',
    icon: 'bot',
  },
  {
    code: 'SYS-04',
    title: 'Servo Drives & Control Systems',
    description:
      'Motion control integration, drive parameter checks, sensor integration, and electrical control panel wiring diagnostics.',
    icon: 'activity',
  },
  {
    code: 'SYS-05',
    title: 'Industrial Production Automation',
    description:
      'End-to-end automation across forging press lines, billet heating & transfer, laser welding cells, HV testing, and cutting stations.',
    icon: 'factory',
  },
  {
    code: 'SYS-06',
    title: 'Preventive Maintenance & Breakdown Handling',
    description:
      'Structured root-cause breakdown response, hydraulic and pneumatic system upkeep, and SAP spare parts management.',
    icon: 'wrench',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'plc',
    code: 'CAT // 01',
    title: 'PLC Programming',
    description: 'Industrial controllers and engineering programming environments for sequence and safety logic.',
    icon: 'cpu',
    accent: 'cyan',
    skills: [
      'Mitsubishi PLC',
      'Delta PLC',
      'Siemens PLC',
      'GX Works2 / GX Works3',
      'WPLSoft / ISPSoft',
      'TIA Portal',
      'STEP7 Micro/WIN',
    ],
  },
  {
    id: 'hmi',
    code: 'CAT // 02',
    title: 'HMI & SCADA',
    description: 'Operator touch panels, screen engineering, monitoring dashboards, and process visualization.',
    icon: 'monitor',
    accent: 'blue',
    skills: [
      'Mitsubishi GT Designer3',
      'Delta DOPSoft / DIA Screen',
      'Siemens WinCC',
      'GOT2000',
      'KTP Basic Panels',
    ],
  },
  {
    id: 'robotics',
    code: 'CAT // 03',
    title: 'Robotics',
    description: 'Articulated and SCARA robot teaching, cell interlocking, and multi-station part handling.',
    icon: 'bot',
    accent: 'cyan',
    skills: [
      'ABB 6-Axis Robot',
      'Yaskawa 6-Axis Robot',
      'Delta 6-Axis Robot',
      'Delta SCARA Robot',
    ],
  },
  {
    id: 'other',
    code: 'CAT // 04',
    title: 'Automation, Control & Tools',
    description: 'Supporting electrical, motion, sensing, plant maintenance, and scripting capabilities.',
    icon: 'layers',
    accent: 'blue',
    skills: [
      'Industrial Automation',
      'Servo Drives',
      'Panel Wiring',
      'Electrical Troubleshooting',
      'Sensor Integration',
      'Vision Systems',
      'IoT-Based Systems',
      'SAP',
      'Python',
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'rkfl',
    company: 'Ramkrishna Forgings Limited',
    role: 'Engineer – Automation Engineering',
    badge: 'Current Role',
    tag: 'FORGING & ROBOTICS',
    responsibilities: [
      'PLC programming and logic development.',
      'Robot teaching and troubleshooting.',
      'Forging press line automation.',
      'Billet heating and transfer automation.',
      'Robot and press synchronization.',
      'Breakdown handling.',
      'SAP spare parts management.',
      'Preventive maintenance.',
    ],
  },
  {
    id: 'spectrum',
    company: 'Spectrum Electrical Industries Limited',
    role: 'Junior Engineer – Automation',
    badge: 'Previous Role',
    tag: 'WELDING & HV TESTING',
    responsibilities: [
      'Laser welding robot programming.',
      'Delta SCARA robot programming.',
      'HV testing automation.',
      'Robot programming for 96 types of parts.',
      'Electrical control system troubleshooting.',
    ],
  },
  {
    id: 'roborbit',
    company: 'Roborbit Technologies Pvt. Ltd.',
    role: 'Control Engineer',
    badge: 'Previous Role',
    tag: 'PLC, HMI & CELLS',
    responsibilities: [
      'PLC programming.',
      'HMI designing.',
      'Electrical panel wiring.',
      'Robot programming.',
      'Conveyor and cutting station automation.',
    ],
  },
  {
    id: 'jbm',
    company: 'JBM Group (NMPL Limited)',
    role: 'Apprentice – Maintenance',
    badge: 'Foundation',
    tag: 'PRESS MAINTENANCE',
    responsibilities: [
      'Hydraulic and pneumatic press maintenance.',
      'Preventive maintenance.',
      'Spot welding machine parameter settings.',
      'Electrical and mechanical troubleshooting.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'forging-press-line',
    number: '01',
    category: 'Forging & Robotics',
    title: 'Robotic Automation & Forging Press Line',
    shortDesc:
      'End-to-end automated billet heating, temperature-verified transfer, and robotic synchronization across Upset, Blocker, Finisher, and a 6000-ton forging press.',
    keySpec: '1250°C–1300°C | 6000T Press',
    company: 'Ramkrishna Forgings Limited',
    illustration: 'forging',
    highlights: [
      'Billet cutting and induction heating automation.',
      'Temperature monitoring in the 1250°C–1300°C operating band.',
      'Conveyor and optical pyrometer feedback interlocking.',
      'Robotic billet handling and synchronized transfer.',
      'Upset, Blocker, Finisher, and 6000-ton forging press integration.',
    ],
    technologies: [
      'PLC Control Logic',
      'Industrial 6-Axis Robot',
      'Induction Heating',
      'Pyrometer Feedback',
      'Conveyor Interlocking',
      '6000-Ton Forging Press',
    ],
    workflow: [
      { step: '01', label: 'Billet Cutting', detail: 'Automated feed & sizing' },
      { step: '02', label: 'Induction Heat', detail: '1250°C–1300°C target' },
      { step: '03', label: 'Pyrometer Check', detail: 'Temp feedback gate' },
      { step: '04', label: 'Robot Transfer', detail: 'Synchronized handling' },
      { step: '05', label: '6000T Press', detail: 'Upset → Blocker → Finisher' },
    ],
  },
  {
    id: 'laser-welding-robot',
    number: '02',
    category: 'Laser & Robotics',
    title: 'Laser Welding Robot Automation',
    shortDesc:
      'Multi-variant automated laser welding cell supporting 96 part programs with synchronized wire feeding, laser power source, chiller monitoring, and fixture changeover.',
    keySpec: '96 Part Programs',
    company: 'Spectrum Electrical Industries Limited',
    illustration: 'laser',
    highlights: [
      '96 different part programs managed for diverse production variants.',
      'Precision robot welding process programming and tuning.',
      'Laser power source and chiller unit integration and monitoring.',
      'Synchronized wire feeding system control.',
      'Fixture changeover and cycle synchronization logic.',
    ],
    technologies: [
      'Industrial Welding Robot',
      'Laser Power Source',
      'Industrial Chiller',
      'Wire Feeding System',
      'Fixture Interlocking',
      'Multi-Program Selection',
    ],
    workflow: [
      { step: '01', label: 'Fixture Setup', detail: 'Changeover & clamp' },
      { step: '02', label: 'Program Load', detail: '1 of 96 part recipes' },
      { step: '03', label: 'Source Ready', detail: 'Laser & chiller OK' },
      { step: '04', label: 'Robot Weld', detail: 'Synced wire feeding' },
      { step: '05', label: 'Cycle Complete', detail: 'Safe retract & release' },
    ],
  },
  {
    id: 'scara-hv-testing',
    number: '03',
    category: 'Robotics & Testing',
    title: 'Delta SCARA Robot – HV Testing',
    shortDesc:
      'Automated high-voltage and continuity test cell programmed in DRA Studio with 22 targeted testing points and pneumatic OK-signal de-clamping.',
    keySpec: '22 Test Points | DRA Studio',
    company: 'Spectrum Electrical Industries Limited',
    illustration: 'scara',
    highlights: [
      'Robot path and sequence programming using DRA Studio.',
      '22 distinct testing points executed with repeatable positioning.',
      'Automated continuity testing sequence.',
      'High-voltage (HV) testing integration and interlocks.',
      'Automatic OK signal generation and pneumatic cylinder de-clamping.',
    ],
    technologies: [
      'Delta SCARA Robot',
      'DRA Studio',
      'HV Testing Unit',
      'Continuity Testing',
      'Pneumatic Cylinders',
      'PLC Interlocks',
    ],
    workflow: [
      { step: '01', label: 'Part Clamped', detail: 'Pneumatic fixture lock' },
      { step: '02', label: 'SCARA Indexing', detail: '22 programmed points' },
      { step: '03', label: 'Continuity Test', detail: 'Electrical path check' },
      { step: '04', label: 'HV Test', detail: 'High-voltage verification' },
      { step: '05', label: 'OK & De-clamp', detail: 'Auto cylinder release' },
    ],
  },
  {
    id: 'cutting-station-automation',
    number: '04',
    category: 'Cell Automation',
    title: 'Cutting Station Automation',
    shortDesc:
      'Integrated multi-station manufacturing cell combining sensor-based conveyor detection, robotic pickup, bending integration, cutting, deburring, and flange fitting.',
    keySpec: 'Multi-Station Cell',
    company: 'Roborbit Technologies Pvt. Ltd.',
    illustration: 'cutting',
    highlights: [
      'Conveyor part detection using industrial sensor integration.',
      'Robotic part pickup and station-to-station transfer.',
      'Bending machine integration and signal handshaking.',
      'Automated cutting and deburring sequence.',
      'Flange fitting automation with coordinated cell control.',
    ],
    technologies: [
      'PLC Programming',
      'HMI Design',
      'Sensor Integration',
      'Industrial Robot',
      'Bending Integration',
      'Electrical Panel Wiring',
    ],
    workflow: [
      { step: '01', label: 'Part Detect', detail: 'Conveyor sensor trigger' },
      { step: '02', label: 'Robot Pickup', detail: 'Grip & transfer' },
      { step: '03', label: 'Bending', detail: 'Machine handshake' },
      { step: '04', label: 'Cut & Deburr', detail: 'Edge finish cycle' },
      { step: '05', label: 'Flange Fit', detail: 'Automated assembly' },
    ],
  },
  {
    id: 'hydraulic-pneumatic-press',
    number: '05',
    category: 'Press Maintenance',
    title: 'Hydraulic & Pneumatic Press Maintenance',
    shortDesc:
      'Systematic inspection, troubleshooting, and reliability maintenance of industrial hydraulic and pneumatic press systems, solenoid valves, and pressure sensors.',
    keySpec: 'Hydraulics & Pneumatics',
    company: 'JBM Group (NMPL Limited)',
    illustration: 'hydraulic',
    highlights: [
      'Hydraulic system inspection and line integrity checks.',
      'Pneumatic troubleshooting for actuator and air-circuit faults.',
      'Solenoid valve maintenance and switching verification.',
      'Sensor and pressure monitoring to maintain safe operating conditions.',
    ],
    technologies: [
      'Hydraulic Systems',
      'Pneumatic Circuits',
      'Solenoid Valves',
      'Pressure Sensors',
      'Preventive Maintenance',
      'Fault Diagnostics',
    ],
    workflow: [
      { step: '01', label: 'Inspection', detail: 'Hydraulic & air lines' },
      { step: '02', label: 'Pressure Check', detail: 'Sensor & gauge verify' },
      { step: '03', label: 'Valve Service', detail: 'Solenoid maintenance' },
      { step: '04', label: 'Fault Trace', detail: 'Electrical/mech check' },
      { step: '05', label: 'Run Validation', detail: 'Press cycle ready' },
    ],
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'B.Tech — Electrical & Electronics Engineering',
    institution: 'Radharaman Engineering College, Bhopal',
    level: 'Undergraduate Degree',
    code: 'EDU-01',
  },
  {
    id: 'diploma',
    degree: 'Diploma in Electrical Engineering',
    institution: 'Sanjivani K.B.P. Polytechnic, Kopargaon',
    level: 'Technical Diploma',
    code: 'EDU-02',
  },
  {
    id: 'tenth',
    degree: '10th Standard',
    institution: 'BSEB Board',
    level: 'Secondary Education',
    code: 'EDU-03',
  },
];

export const SOFTWARE_TOOLS = [
  {
    name: 'Mitsubishi GX Works2 / GX Works3',
    category: 'PLC Engineering',
    short: 'GX2/3',
    vendor: 'Mitsubishi Electric',
  },
  {
    name: 'Delta ISPSoft / WPLSoft',
    category: 'PLC Engineering',
    short: 'ISP',
    vendor: 'Delta Electronics',
  },
  {
    name: 'Siemens TIA Portal',
    category: 'PLC & Automation',
    short: 'TIA',
    vendor: 'Siemens',
  },
  {
    name: 'WinCC',
    category: 'HMI / SCADA',
    short: 'WCC',
    vendor: 'Siemens',
  },
  {
    name: 'GT Designer3',
    category: 'HMI Engineering',
    short: 'GT3',
    vendor: 'Mitsubishi Electric',
  },
  {
    name: 'DOPSoft',
    category: 'HMI Engineering',
    short: 'DOP',
    vendor: 'Delta Electronics',
  },
  {
    name: 'ABB Robotics',
    category: 'Industrial Robotics',
    short: 'ABB',
    vendor: 'ABB',
  },
  {
    name: 'Yaskawa Robotics',
    category: 'Industrial Robotics',
    short: 'MOT',
    vendor: 'Yaskawa',
  },
  {
    name: 'DRA Studio',
    category: 'SCARA / Robot Suite',
    short: 'DRA',
    vendor: 'Delta Robotics',
  },
  {
    name: 'SAP',
    category: 'Maintenance & Spares',
    short: 'SAP',
    vendor: 'Enterprise ERP',
  },
];
