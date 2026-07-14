export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  duration?: string;
  type: "Full-Time" | "Part-Time" | "Internship" | "Contract" | "Volunteer";
  description: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  description: string[];
  technologies: string[];
  impact?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: { name: string; level: number }[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
}

export interface AwardItem {
  title: string;
  event: string;
  date: string;
  description: string[];
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  description: string[];
}
