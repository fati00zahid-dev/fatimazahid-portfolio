export type SkillIconKey = 'network' | 'terminal' | 'gear' | 'padlock' | 'shield';

export type ProjectId =
  | 'password-analyzer'
  | 'cipher-encryptor'
  | 'port-scanner'
  | 'phishing-inspector';

export interface SkillItem {
  id: string;
  title: string;
  description: string;
  icon: SkillIconKey;
  topics: string[];
}

export interface ProjectItem {
  id: ProjectId;
  index: string;
  title: string;
  category: string;
  summary: string;
  focusAreas: string[];
  circuitVariant: 0 | 1 | 2 | 3;
  previewLabel: string;
  previewNote: string;
  icon: SkillIconKey;
}

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const PROFILE = {
  name: 'Fatima Zahid',
  firstName: 'Fatima',
  lastName: 'Zahid',
  initials: 'FZ',
  role: 'BS Cyber Security Student (1st Semester) — Air University, Islamabad',
  program: 'BS Cyber Security',
  degree: 'Bachelor of Science in Cyber Security (BS Cyber Security)',
  institution: 'Air University, Islamabad',
  semester: 'First Semester (2026)',
  tagline: 'Building Resilient Code and a Security-First Mindset.',
  location: 'Islamabad, Pakistan',
  availability: 'Available for Entry-Level Security Research & Study Groups',
  email: 'fati00zahid@gmail.com',
  website: 'fatimazahid.github.io',
  websiteUrl: 'https://fatimazahid.github.io',
  linkedin: 'linkedin.com/in/fatima-zahid-cybersec',
  linkedinUrl: 'https://linkedin.com/in/fatima-zahid-cybersec',
  github: 'github.com/fatimazahid-sec',
  githubUrl: 'https://github.com/fatimazahid-sec',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Milestones', href: '#milestones', id: 'milestones' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'I am a first-semester BS Cyber Security student at Air University, Islamabad. My journey began with a simple curiosity — how does information stay safe as it moves across the world? — and has grown into a deliberate study of networks, operating systems, code, and cryptography.',
  'Right now, my focus is on building rock-solid fundamentals rather than rushing ahead. I spend my study time exploring how networks route and protect packets, how operating systems enforce permissions and isolation, how clean code avoids subtle security flaws, and how cryptography turns mathematical ideas into practical privacy.',
  'I created this portfolio to document my coursework, small foundational utilities, and ongoing curiosity—and to connect with instructors, classmates, study groups, and future internship reviewers who value disciplined learning and a security-first mindset.',
];

export const CORE_CURIOSITY_PILLARS = [
  { label: 'Networks', detail: 'Packet flow & trust boundaries' },
  { label: 'Operating Systems', detail: 'Permissions & Linux internals' },
  { label: 'Code', detail: 'Clean, defensive scripting' },
  { label: 'Cryptography', detail: 'Confidentiality & integrity' },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'network-fundamentals',
    title: 'Network Fundamentals',
    description:
      'Understanding TCP/IP protocols, OSI layers, subnetting, and how data travels securely across networks.',
    icon: 'network',
    topics: ['TCP/IP', 'OSI Model', 'Subnetting'],
  },
  {
    id: 'linux-cli',
    title: 'Linux & CLI Operations',
    description:
      'Navigating Linux environments, managing file permissions, and automating routine tasks via Bash.',
    icon: 'terminal',
    topics: ['Shell Navigation', 'Permissions', 'Bash'],
  },
  {
    id: 'python-scripting',
    title: 'Python Scripting',
    description:
      'Writing clean scripts for basic automation, log parsing, and foundational security utilities.',
    icon: 'gear',
    topics: ['Automation', 'Log Parsing', 'Utilities'],
  },
  {
    id: 'cryptography-basics',
    title: 'Cryptography Basics',
    description:
      'Exploring hashing algorithms, symmetric/asymmetric encryption, and data integrity principles.',
    icon: 'padlock',
    topics: ['Hashing', 'Encryption', 'Integrity'],
  },
  {
    id: 'threat-awareness',
    title: 'Threat & Vulnerability Awareness',
    description:
      'Identifying common attack vectors like phishing, malware, and weak authentication practices.',
    icon: 'shield',
    topics: ['Phishing', 'Malware', 'Authentication'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'password-analyzer',
    index: '01',
    title: 'Password Strength & Entropy Analyzer',
    category: 'Python / Security Tooling',
    summary:
      'A CLI/web tool that evaluates password complexity, checks against common breach patterns, and estimates brute-force crack times.',
    focusAreas: ['Entropy Math', 'Pattern Checks', 'Auth Hygiene'],
    circuitVariant: 0,
    previewLabel: 'Interactive Preview',
    previewNote:
      'Browser-based concept preview. All checks run locally in your browser; nothing is transmitted or stored.',
    icon: 'padlock',
  },
  {
    id: 'cipher-encryptor',
    index: '02',
    title: 'Caesar & Vigenère Cipher Encryptor',
    category: 'Cryptography Basics',
    summary:
      'An interactive encryption/decryption script demonstrating classical symmetric ciphers and frequency analysis.',
    focusAreas: ['Symmetric Ciphers', 'Key Shifts', 'Frequency Analysis'],
    circuitVariant: 1,
    previewLabel: 'Interactive Preview',
    previewNote:
      'Browser-based concept preview illustrating classical cipher mechanics and ciphertext letter distribution.',
    icon: 'gear',
  },
  {
    id: 'port-scanner',
    index: '03',
    title: 'Home Network Packet & Port Scanner',
    category: 'Network Security',
    summary:
      'A foundational Python utility using socket programming to scan open local ports and map active devices.',
    focusAreas: ['Python Sockets', 'TCP Ports', 'Local Discovery'],
    circuitVariant: 2,
    previewLabel: 'Sample Walkthrough',
    previewNote:
      'Simulated lab readout (browsers cannot open raw TCP sockets). Illustrates how the Python utility reports ports on an authorized local subnet.',
    icon: 'network',
  },
  {
    id: 'phishing-inspector',
    index: '04',
    title: 'Phishing Awareness & URL Inspector',
    category: 'Threat Analysis',
    summary:
      'A simple checklist and link-parsing tool designed to flag suspicious domain spoofing and common social engineering red flags.',
    focusAreas: ['URL Parsing', 'Spoofing Checks', 'Social Engineering'],
    circuitVariant: 3,
    previewLabel: 'Interactive Preview',
    previewNote:
      'Browser-based concept preview. Parses link structure heuristically without requesting the destination URL.',
    icon: 'shield',
  },
];
