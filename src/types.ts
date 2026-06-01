export interface ContactInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
}

export interface WorkExperience {
  id: string;
  jobTitle: string;
  companyName: string;
  startDate: string;
  endDate: string;
  location: string;
  bullets: string[];
}

export interface Education {
  id: string;
  schoolName: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  location: string;
  gpa?: string;
  bullets?: string[];
}

export interface Project {
  id: string;
  projectName: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
  bullets: string[];
  techStack?: string[];
}

export interface SkillCategory {
  id: string;
  categoryName: string;
  skills: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface ResumeData {
  contact: ContactInfo;
  summary: string;
  experience: WorkExperience[];
  education: Education[];
  skills: SkillCategory[];
  projects: Project[];
  certifications: Certification[];
}

export type ResumeTemplateType = "professional" | "minimalist" | "modern" | "serif";

export interface RephrasingBulletDiff {
  original: string;
  rephrased: string;
  isCustomModified?: boolean;
}

export interface RephrasedExperienceDiff {
  id: string;
  jobTitle: string;
  companyName: string;
  bullets: RephrasingBulletDiff[];
}

export interface RephrasingProjectDiff {
  id: string;
  projectName: string;
  bullets: RephrasingBulletDiff[];
}

export interface RephraseResult {
  summary: {
    original: string;
    rephrased: string;
  };
  experience: RephrasedExperienceDiff[];
  projects: RephrasingProjectDiff[];
}
