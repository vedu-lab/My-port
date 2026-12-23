export interface LanguageSlice {
  name: string;
  bytes: number;
}

export interface RepoItem {
  id: string;
  name: string;
  fullName: string;
  owner: string;
  description: string;
  url: string;
  homepageUrl?: string | null;
  isFork: boolean;
  isCollab: boolean;
  isArchived: boolean;
  isEmpty?: boolean;
  primaryLanguage: string | null;
  languages: LanguageSlice[];
  stars: number;
  forks: number;
  topics: string[];
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  // Optional curated fields for featured showcase
  featured?: boolean;
  badge?: string;
  tagline?: string;
  highlights?: string[];
  visualTheme?: 'terminal' | 'notch' | 'leaderboard' | 'aerogrid' | 'detective';
}

export interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  tags: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProfileConfig {
  name: string;
  handle: string;
  roleEyebrow: string;
  availabilityLabel: string;
  shortBio: string;
  aboutParagraph: string;
  avatarUrl: string;
  githubUrl: string;
  // Leave blank until you want to display them — UI adapts automatically!
  email: string;
  linkedinUrl: string;
  twitterUrl: string;
  resumeUrl: string;
  location: string;
  skills: SkillGroup[];
  capabilities: CapabilityItem[];
  processSteps: ProcessStep[];
}
