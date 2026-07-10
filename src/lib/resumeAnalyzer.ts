import type { ResumeAnalysis } from "./storage";

const SKILL_DICT = [
  "javascript","typescript","react","node","node.js","next.js","tailwind","html","css","sass",
  "python","java","c++","c#","go","rust","kotlin","swift",
  "sql","postgres","mysql","mongodb","redis","graphql","rest",
  "aws","azure","gcp","docker","kubernetes","terraform","linux","bash","git","github",
  "figma","photoshop","illustrator","ux","ui","design system","user research",
  "pytorch","tensorflow","pandas","numpy","scikit-learn","llm","rag","transformer","nlp","machine learning","deep learning",
  "excel","tableau","power bi","seo","sem","google analytics","copywriting","content strategy",
  "product management","roadmap","agile","scrum","stakeholder",
  "penetration testing","siem","incident response","cryptography","networking",
];

const EDU_KEYS = ["bachelor","master","b.tech","btech","m.tech","mtech","b.sc","m.sc","phd","university","college","degree","diploma"];
const EXP_KEYS = ["experience","intern","engineer","developer","analyst","manager","designer","consultant","associate","lead","architect"];
const PROJ_KEYS = ["project","built","developed","implemented","created","designed","launched"];
const CERT_KEYS = ["certified","certificate","certification","aws certified","google certified","microsoft certified","coursera","udemy"];

function lines(text: string): string[] {
  return text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
}

function uniq<T>(arr: T[]): T[] { return Array.from(new Set(arr)); }

export function analyzeResumeText(text: string, fileName: string): ResumeAnalysis {
  const lower = text.toLowerCase();
  const wc = text.split(/\s+/).filter(Boolean).length;

  const skills = uniq(SKILL_DICT.filter((s) => lower.includes(s))).map((s) =>
    s.replace(/\b\w/g, (c) => c.toUpperCase()),
  );

  const pickLines = (keys: string[]) =>
    uniq(
      lines(text).filter((l) => {
        const ll = l.toLowerCase();
        return keys.some((k) => ll.includes(k));
      }),
    ).slice(0, 6);

  const education = pickLines(EDU_KEYS);
  const experience = pickLines(EXP_KEYS);
  const projects = pickLines(PROJ_KEYS);
  const certifications = pickLines(CERT_KEYS);

  // Score components (out of 100)
  const skillsScore = Math.min(25, skills.length * 2);
  const eduScore = education.length ? 15 : 0;
  const expScore = Math.min(25, experience.length * 5);
  const projScore = Math.min(15, projects.length * 3);
  const certScore = Math.min(10, certifications.length * 4);
  const lenScore = wc >= 250 && wc <= 900 ? 10 : wc > 100 ? 6 : 3;
  const score = Math.min(100, skillsScore + eduScore + expScore + projScore + certScore + lenScore);

  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const suggestions: string[] = [];

  if (skills.length >= 8) strengths.push(`Strong technical vocabulary (${skills.length} skills detected)`);
  else weaknesses.push("Few recognizable skills — add a clear Skills section");

  if (experience.length >= 2) strengths.push("Clear work / role indicators found");
  else weaknesses.push("Experience section is thin or hard to parse");

  if (projects.length >= 2) strengths.push("Concrete projects listed");
  else suggestions.push("Add 2–3 concrete projects with outcomes and metrics");

  if (education.length) strengths.push("Education section is present");
  else weaknesses.push("No education entry detected");

  if (certifications.length) strengths.push("Certifications strengthen credibility");
  else suggestions.push("Add relevant certifications (AWS, Google, Coursera, etc.)");

  if (wc < 250) suggestions.push("Resume is short — aim for 300–700 words with impact bullets");
  if (wc > 1000) suggestions.push("Resume is long — trim to 1 page for early career, 2 max for senior");

  suggestions.push("Use action verbs and quantify impact (e.g. 'Improved API latency by 40%')");
  suggestions.push("Match keywords to your target role for ATS-friendly parsing");

  return {
    fileName,
    createdAt: Date.now(),
    text,
    score,
    skills,
    education,
    experience,
    projects,
    certifications,
    strengths,
    weaknesses,
    suggestions,
  };
}

/** Best-effort text extraction from an uploaded File. Supports .txt directly and .pdf/.docx as raw text strip. */
export async function extractTextFromFile(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  if (name.endsWith(".txt") || file.type.startsWith("text/")) {
    return await file.text();
  }
  // Fallback: read as bytes and pull printable ASCII (works okay for many PDFs' embedded text stream / DOCX).
  const buf = new Uint8Array(await file.arrayBuffer());
  let out = "";
  for (let i = 0; i < buf.length; i++) {
    const c = buf[i];
    if ((c >= 32 && c < 127) || c === 10 || c === 13 || c === 9) out += String.fromCharCode(c);
    else out += " ";
  }
  // Collapse whitespace
  return out.replace(/\s+/g, " ").trim();
}
