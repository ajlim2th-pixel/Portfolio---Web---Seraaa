/**
 * portfolio-config.js
 * Single source of truth for personal metadata, local logo paths,
 * academic standing, GitHub handle, and 3D projects.
 */

export const PORTFOLIO_CONFIG = {
  profile: {
    realFacePath: '/assets/real-face.jpg',
    characterAvatarPath: '/assets/character-avatar.jpg'
  },
  techStack: [
    { id: 'html', name: 'HTML', short: 'HT', logoPath: '/assets/logos/html.png' },
    { id: 'css', name: 'CSS', short: 'CS', logoPath: '/assets/logos/css.png' },
    { id: 'javascript', name: 'JavaScript', short: 'JS', logoPath: '/assets/logos/javascript.jpg' },
    { id: 'nodejs', name: 'Node.js', short: 'ND', logoPath: '/assets/logos/nodejs.png' },
    { id: 'kotlin', name: 'Kotlin', short: 'KT', logoPath: '/assets/logos/kotlin.jpg' },
    { id: 'java', name: 'Java', short: 'JV', logoPath: '/assets/logos/java.png' },
    { id: 'cpp', name: 'C++', short: 'C+', logoPath: '/assets/logos/cpp.png' },
    { id: 'python', name: 'Python', short: 'PY', logoPath: '/assets/logos/python.png' }
  ],
  aiTools: [
    {
      id: 'codex',
      name: 'Codex',
      short: 'CX',
      tier: 'PRO',
      logoPath: '/assets/logos/codex.png',
      description: 'Agentic code generation, debugging, and architecture iteration.'
    },
    {
      id: 'gemini',
      name: 'Gemini',
      short: 'GM',
      tier: 'PLUS',
      logoPath: '/assets/logos/gemini.png',
      description: 'Systems planning, multimodal prototyping, and technical research.'
    },
    {
      id: 'claude',
      name: 'Claude',
      short: 'CL',
      tier: 'FREE',
      logoPath: '/assets/logos/claude.png',
      description: 'please sponsor me😢',
      isFreeTier: true
    }
  ],
education: [
    {
      id: 'bulsu-bscpe',
      institution: 'Bulacan State University (BulSU)',
      program: 'Bachelor of Science in Computer Engineering (BS CpE)',
      detail: '1st Year · Current Program',
      logoPath: '/assets/bulsu-logo.png',
      logoScale: 1.18,
      fallbackText: 'BULSU',
      badgeLabel: 'GWA',
      badgeValue: '1.45',
      highlightBadge: true
    },
    {
      id: 'bulsu-bit',
      institution: 'Bulacan State University (BulSU)',
      program: 'Bachelor of Industrial Technology, Major in Computer Technology',
      detail: 'Previous Program · Shifted to Computer Engineering',
      logoPath: '/assets/bulsu-logo.png',
      logoScale: 1.18,
      fallbackText: 'BULSU'
    },
    {
      id: 'smcm-shs',
      institution: "St. Mary's College of Meycauayan",
      program: 'Science, Technology, Engineering, and Mathematics (STEM)',
      detail: 'Senior High School',
      logoPath: '/assets/smcm-logo.jpg',
      logoScale: 1,
      fallbackText: 'SMCM'
    }
  ],
  github: {
    username: 'ajlim2th-pixel',
    profileUrl: 'https://github.com/ajlim2th-pixel'
  },
  projects: [
    {
      id: 'magastos',
      title: 'Magastos — Budget Tracker',
      tags: ['MOBILE APP', 'ANDROID // KOTLIN'],
      description: 'Personal expense telemetry and daily spending limits engineered for fast offline-first budget tracking.',
      platform: '',
      badgeLabel: '',
      url: '[]',
      icon: 'wallet',
      logoPath: '/assets/logos/magastos-logo.png'
    },
    {
      id: 'jollibeh',
      title: 'Jollibeh KIOSK',
      tags: ['GUI', 'Java'],
      description: 'A copy of Jollibee KIOSK, Final Project in Computer Programming 2.',
      platform: 'github',
      badgeLabel: 'View on GitHub',
      url: 'https://github.com/ajlim2th-pixel/Jollibeh-ComProg2-JAVA',
      icon: 'jollibee',
      logoPath: '/assets/logos/jollibee-logo.png'
    },
    {
      id: 'seratap-nfc',
      title: 'SeraTap NFC',
      tags: ['MOBILE APP', 'NFC'],
      description: 'Instant tap-to-share digital profile and smart payload utility leveraging native Android NFC HCE.',
      platform: 'web',
      badgeLabel: 'Live Website',
      url: 'https://seraaa-nfc.onrender.com/alwyn',
      icon: 'waves',
      logoPath: '/assets/logos/seratap-nfc.png'
    },
    {
      id: 'CoffeeHolic',
      title: 'CoffeeHolic POS',
      tags: ['GUI', 'Java','Commission'],
      description: 'A POS system for a coffee shop, Final Project in Computer Programming 2.',
      platform: 'github',
      badgeLabel: 'View on GitHub',
      url: 'https://github.com/ajlim2th-pixel/CoffeeHolic-ComProg2-JAVA',
      icon: 'coffee',
      logoPath: '/assets/logos/coffeeholic-logo.jpg'
    },
    {
      id: 'LRT BULSU',
      title: 'LRT BULSU COPY',
      tags: ['GUI', 'Java', 'Commission'],
      description: 'Utility application focused on clean ergonomics, low battery overhead, and offline resilience.',
      platform: 'github',
      badgeLabel: 'View on GitHub',
      url: 'https://github.com/ajlim2th-pixel/LRTBULSU---ComProg2-Java',
      icon: 'train',
      logoPath: '/assets/logos/Lrt-Bulsu.png'
    },
    {
      id: 'KerwinNoja',
      title: 'Kerwin Noja The Runner',
      tags: ['WEB', 'Game'],
      description: 'A simple endless runner game built with HTML, CSS, and JavaScript. The player controls a character that must avoid obstacles and collect coins to score points.',
      platform: 'web',
      badgeLabel: 'Live Website ↗',
      url: 'https://kerwin-noja-the-runner-seraaa-1.onrender.com',
      icon: 'man',
      logoPath: '/assets/logos/kerwin-noja.jpg'
    }
  ]
};