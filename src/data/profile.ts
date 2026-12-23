import { ProfileConfig } from '../types/portfolio';

export const PROFILE: ProfileConfig = {
  name: 'Vedant Saware',
  handle: 'vedu-lab',
  roleEyebrow: "Hey, I'm a B.Tech CSE (AI/ML) Student & Builder",
  availabilityLabel: 'Open to collaborations',
  shortBio:
    'B.Tech CSE (AI/ML) undergraduate at S-VYASA, Bangalore (Expected 2030) building AI tooling, developer-productivity systems, and macOS software.',
  aboutParagraph:
    'I study Computer Science & Engineering (AI/ML) at S-VYASA, Deemed to be University, Bangalore. I build across the stack—from backend logic and CLI tools to polished, production-style UI—focused on AI agent tooling, native Apple Silicon software, and auditable developer workflows. Every repository below stays synced directly with GitHub.',
  avatarUrl: 'https://avatars.githubusercontent.com/u/319009697?v=4',
  githubUrl: 'https://github.com/vedu-lab',

  // Optional: fill these in anytime to light up extra links & buttons in the UI
  email: 'vedusaware@gmail.com',
  linkedinUrl: '',
  twitterUrl: '',
  resumeUrl: '/Vedant_Saware_Resume.pdf',
  location: 'Bangalore, India',

  skills: [
    {
      category: 'Languages',
      items: ['Python', 'HTML / CSS'],
    },
    {
      category: 'Systems & AI',
      items: [
        'AI Coding Agents',
        'OS Sandboxing',
        'SQLite Audit Logs',
        'macOS / SwiftUI',
        'Applied ML',
        'PowerShell / Shell',
      ],
    },
    {
      category: 'Web & Tooling',
      items: ['React', 'Vite', 'Tailwind CSS', 'Git & GitHub', 'Docker', 'REST APIs'],
    },
  ],

  capabilities: [
    {
      index: '01',
      title: 'AI Agents & Developer Tooling',
      summary:
        'Model-agnostic CLI agents and safety-first developer workflows with OS-level sandboxing, capability permissions, shadow git checkpoints, and deterministic event logs.',
      tags: ['TypeScript', 'LLM Providers', 'Landlock / Seatbelt', 'SQLite'],
    },
    {
      index: '02',
      title: 'Native macOS & Desktop Utilities',
      summary:
        'Fast, lightweight Apple Silicon experiences built around system integration—audio routing, per-app controls, dynamic overlays, media widgets, and custom workspaces.',
      tags: ['Swift', 'macOS 14+', 'Apple Silicon', 'Shell'],
    },
    {
      index: '03',
      title: 'Full-Stack Web & Auditing Systems',
      summary:
        'Data-backed web apps focused on clarity and trust, including multi-signal pull request scoring engines, gaming detection passes, and real-time leaderboards.',
      tags: ['TypeScript', 'Python', 'React', 'GitHub API'],
    },
    {
      index: '04',
      title: 'CS Fundamentals & Applied ML',
      summary:
        'Hands-on exploration of operating systems, networking, process permissions, and collaborative AI dashboards like hyperlocal PM2.5 air-quality estimation.',
      tags: ['Python', 'OS Internals', 'Networking', 'ML Dashboards'],
    },
  ],

  processSteps: [
    {
      number: '01',
      title: 'Plan & Architect',
      description:
        'Map real constraints first—threat models, platform boundaries, data contracts, and a clean architecture before writing production code.',
    },
    {
      number: '02',
      title: 'Build & Develop',
      description:
        'Ship sharp, maintainable interfaces and dependable core logic in parallel, favoring observable behavior over silent state mutations.',
    },
    {
      number: '03',
      title: 'Verify & Iterate',
      description:
        'Validate with deterministic checks, auditable outputs, and real-world usage—refining speed, UX polish, and reliability every cycle.',
    },
  ],
};
