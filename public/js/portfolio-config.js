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
      platform: 'github',
      badgeLabel: 'View on GitHub',
      url: '[GITHUB_REPO_URL]',
      icon: 'wallet',
      logoPath: '/assets/logos/magastos-logo.png'
    },
    {
      id: 'carinderia-counter',
      title: 'Carinderia Counter',
      tags: ['WEB SYSTEM', 'POS // FULL-STACK'],
      description: 'Lightweight order tallying and shift sales reconciliation system tailored for fast-paced local eateries.',
      platform: 'web',
      badgeLabel: 'Live Website ↗',
      url: '[LIVE_SITE_URL]',
      icon: 'grid',
      logoPath: '/assets/logos/carinderia-counter.png'
    },
    {
      id: 'seratap-nfc',
      title: 'SeraTap NFC',
      tags: ['MOBILE APP', 'NFC // ANDROID'],
      description: 'Instant tap-to-share digital profile and smart payload utility leveraging native Android NFC HCE.',
      platform: 'github',
      badgeLabel: 'View on GitHub',
      url: '[GITHUB_REPO_URL]',
      icon: 'waves',
      logoPath: '/assets/logos/seratap-nfc.png'
    },
    {
      id: 'project-slot-4',
      title: '[PROJECT_TITLE_PLACEHOLDER]',
      tags: ['WEB SYSTEM', 'NODE.JS // CANVAS'],
      description: 'Interactive engineering tool built to visualize real-time algorithms and structured telemetry data.',
      platform: 'web',
      badgeLabel: 'Live Website ↗',
      url: '[LIVE_SITE_URL]',
      icon: 'cpu',
      logoPath: '/assets/logos/project-4.png'
    },
    {
      id: 'project-slot-5',
      title: '[PROJECT_TITLE_PLACEHOLDER]',
      tags: ['MOBILE APP', 'ANDROID // KOTLIN'],
      description: 'Utility application focused on clean ergonomics, low battery overhead, and offline resilience.',
      platform: 'github',
      badgeLabel: 'View on GitHub',
      url: '[GITHUB_REPO_URL]',
      icon: 'terminal',
      logoPath: '/assets/logos/project-5.png'
    },
    {
      id: 'project-slot-6',
      title: '[PROJECT_TITLE_PLACEHOLDER]',
      tags: ['EMBEDDED // WEB', 'CPE LAB'],
      description: 'Hardware-to-web dashboard bridging microcontroller sensor streams with low-latency browser graphics.',
      platform: 'web',
      badgeLabel: 'Live Website ↗',
      url: '[LIVE_SITE_URL]',
      icon: 'circuit',
      logoPath: '/assets/logos/project-6.png'
    }
  ]
};