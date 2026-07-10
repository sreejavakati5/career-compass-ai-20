// LocalStorage helpers for assessment/resume/user state.
import type { CareerKey } from "./appData";

const isBrowser = typeof window !== "undefined";

export interface AssessmentRecord {
  id: string;
  createdAt: number;
  answers: Record<string, number>;
  ranking: { key: CareerKey; score: number }[];
  topCareer: CareerKey;
}

export interface ResumeAnalysis {
  fileName: string;
  createdAt: number;
  text: string;
  score: number;
  skills: string[];
  education: string[];
  experience: string[];
  projects: string[];
  certifications: string[];
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export interface UserProfile {
  name: string;
  email: string;
  bio?: string;
  loggedIn: boolean;
}

const K = {
  assess: "cc-assessments",
  latestAssess: "cc-assessment-latest",
  resume: "cc-resume",
  user: "cc-user",
  targetCareer: "cc-target-career",
};

const get = <T,>(key: string, fallback: T): T => {
  if (!isBrowser) return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};
const set = (key: string, val: unknown) => {
  if (isBrowser) localStorage.setItem(key, JSON.stringify(val));
};

export const store = {
  saveAssessment(rec: AssessmentRecord) {
    const list = get<AssessmentRecord[]>(K.assess, []);
    list.unshift(rec);
    set(K.assess, list.slice(0, 20));
    set(K.latestAssess, rec);
  },
  latestAssessment: () => get<AssessmentRecord | null>(K.latestAssess, null),
  assessments: () => get<AssessmentRecord[]>(K.assess, []),

  saveResume(r: ResumeAnalysis) { set(K.resume, r); },
  resume: () => get<ResumeAnalysis | null>(K.resume, null),

  saveUser(u: UserProfile) { set(K.user, u); },
  user: () => get<UserProfile | null>(K.user, null),
  logout: () => { if (isBrowser) localStorage.removeItem(K.user); },

  saveTargetCareer(key: CareerKey) { set(K.targetCareer, key); },
  targetCareer: () => get<CareerKey | null>(K.targetCareer, null),
};
