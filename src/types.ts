export interface Project {
  id: string;
  title: string;
  type: string;
  status: 'live' | 'concept' | 'platform';
  description: string;
  bullets: string[];
  tech: string[];
  link?: string;
  visualType: 'seats' | 'labellens' | 'datalens' | 'event' | 'pixex';
}

export interface Experience {
  id: string;
  company: string;
  period: string;
  role: string;
  type: string;
  description: string[];
  tags: string[];
  current?: boolean;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: 'Ongoing' | 'Completed';
  scores: { label: string; value: string }[];
  badges: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  icon: string;
  link: string;
}

export interface Achievement {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface Participation {
  id: string;
  type: string;
  title: string;
  subtitle: string;
}
