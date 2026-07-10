export type Category = "Aptitude" | "Personality" | "Technical" | "Interests" | "Soft Skills";

export interface Question {
  id: string;
  category: Category;
  text: string;
  options: { label: string; weights: Partial<Record<CareerKey, number>> }[];
}

export type CareerKey =
  | "software_engineer"
  | "data_scientist"
  | "ai_engineer"
  | "web_developer"
  | "ui_ux_designer"
  | "cyber_security"
  | "cloud_engineer"
  | "business_analyst"
  | "digital_marketer"
  | "product_manager";

export interface Career {
  key: CareerKey;
  title: string;
  tagline: string;
  description: string;
  skills: string[];
  scope: string;
  roadmap: { stage: string; items: string[] }[];
  color: string;
}

export const CAREERS: Record<CareerKey, Career> = {
  software_engineer: {
    key: "software_engineer",
    title: "Software Engineer",
    tagline: "Build reliable systems and applications",
    description:
      "Design, develop, and maintain software systems across web, mobile, or backend services. A versatile role that blends problem-solving with engineering discipline.",
    skills: ["Data Structures", "Algorithms", "Git", "System Design", "Testing", "One backend language (Java/Go/Python)"],
    scope: "Consistently high demand across industries; strong growth into staff, principal, and architect roles.",
    roadmap: [
      { stage: "Foundations (0–3 mo)", items: ["Master one language", "DSA fundamentals", "Version control"] },
      { stage: "Intermediate (3–9 mo)", items: ["Databases & APIs", "Testing & CI/CD", "System design basics"] },
      { stage: "Advanced (9–18 mo)", items: ["Distributed systems", "Performance tuning", "Open-source contribution"] },
    ],
    color: "#7c3aed",
  },
  data_scientist: {
    key: "data_scientist",
    title: "Data Scientist",
    tagline: "Turn data into decisions",
    description:
      "Use statistics, machine learning, and storytelling to extract insights from data and drive business outcomes.",
    skills: ["Python", "SQL", "Statistics", "Pandas / NumPy", "ML fundamentals", "Data visualization"],
    scope: "Rapid growth in every industry — finance, healthcare, retail, and tech.",
    roadmap: [
      { stage: "Foundations", items: ["Python + SQL", "Descriptive & inferential stats", "EDA with Pandas"] },
      { stage: "Intermediate", items: ["Scikit-learn", "Feature engineering", "Kaggle projects"] },
      { stage: "Advanced", items: ["MLOps", "Deep learning", "Business storytelling"] },
    ],
    color: "#2563eb",
  },
  ai_engineer: {
    key: "ai_engineer",
    title: "AI Engineer",
    tagline: "Ship intelligent products",
    description:
      "Build and deploy machine learning and generative AI systems into production — from model selection to inference infrastructure.",
    skills: ["Python", "PyTorch/TensorFlow", "LLMs & RAG", "Vector databases", "MLOps", "Prompt engineering"],
    scope: "One of the fastest-growing roles worldwide, especially with the rise of generative AI.",
    roadmap: [
      { stage: "Foundations", items: ["Linear algebra & probability", "Python for ML", "Neural networks"] },
      { stage: "Intermediate", items: ["Transformers", "Fine-tuning & RAG", "Model deployment"] },
      { stage: "Advanced", items: ["Distributed training", "Evaluation & safety", "Agentic systems"] },
    ],
    color: "#8b5cf6",
  },
  web_developer: {
    key: "web_developer",
    title: "Web Developer",
    tagline: "Craft fast, delightful web experiences",
    description:
      "Build modern web applications using frameworks like React, Next.js, and modern backends. Focus on performance and UX.",
    skills: ["HTML/CSS", "JavaScript/TypeScript", "React", "REST/GraphQL APIs", "Accessibility", "Performance"],
    scope: "Steady, widespread demand across startups and enterprises.",
    roadmap: [
      { stage: "Foundations", items: ["HTML/CSS/JS", "Responsive design", "Git & deployment"] },
      { stage: "Intermediate", items: ["React + TypeScript", "State management", "Testing"] },
      { stage: "Advanced", items: ["SSR & edge", "Performance budgets", "Design systems"] },
    ],
    color: "#0ea5e9",
  },
  ui_ux_designer: {
    key: "ui_ux_designer",
    title: "UI/UX Designer",
    tagline: "Design human-centered products",
    description:
      "Research users, design interfaces, and prototype experiences that are both beautiful and usable.",
    skills: ["Figma", "User research", "Wireframing", "Prototyping", "Visual design", "Design systems"],
    scope: "High demand as products compete on experience, not just features.",
    roadmap: [
      { stage: "Foundations", items: ["Design principles", "Figma", "Typography & color"] },
      { stage: "Intermediate", items: ["User research", "Prototyping", "Case studies"] },
      { stage: "Advanced", items: ["Design systems", "Motion design", "Cross-functional leadership"] },
    ],
    color: "#ec4899",
  },
  cyber_security: {
    key: "cyber_security",
    title: "Cyber Security Analyst",
    tagline: "Defend systems and data",
    description:
      "Identify threats, harden systems, and respond to incidents. Critical role across every modern organization.",
    skills: ["Networking", "Linux", "SIEM tools", "Threat modeling", "Cryptography basics", "Incident response"],
    scope: "Severe global talent shortage — one of the most in-demand fields.",
    roadmap: [
      { stage: "Foundations", items: ["Networking + Linux", "Security fundamentals", "CompTIA Security+"] },
      { stage: "Intermediate", items: ["Blue team tooling", "Penetration testing basics", "Cloud security"] },
      { stage: "Advanced", items: ["Threat hunting", "SOC operations", "Certifications (OSCP/CISSP)"] },
    ],
    color: "#ef4444",
  },
  cloud_engineer: {
    key: "cloud_engineer",
    title: "Cloud Engineer",
    tagline: "Run scalable infrastructure",
    description:
      "Design and operate cloud infrastructure on AWS, GCP, or Azure. Automate everything with IaC and CI/CD.",
    skills: ["Linux", "AWS/GCP/Azure", "Terraform", "Docker & Kubernetes", "CI/CD", "Observability"],
    scope: "Every company is moving to cloud — enduring demand.",
    roadmap: [
      { stage: "Foundations", items: ["Linux & networking", "One cloud provider", "Bash & Python"] },
      { stage: "Intermediate", items: ["Terraform / IaC", "Kubernetes", "CI/CD pipelines"] },
      { stage: "Advanced", items: ["Multi-region architecture", "Cost & security", "Platform engineering"] },
    ],
    color: "#14b8a6",
  },
  business_analyst: {
    key: "business_analyst",
    title: "Business Analyst",
    tagline: "Bridge data, product, and stakeholders",
    description:
      "Translate business needs into requirements, analyze processes, and drive data-informed decisions.",
    skills: ["SQL", "Excel", "Data visualization", "Requirements gathering", "Stakeholder communication", "Process modeling"],
    scope: "Consistent demand across finance, consulting, product, and operations.",
    roadmap: [
      { stage: "Foundations", items: ["SQL + Excel", "Business fundamentals", "Communication"] },
      { stage: "Intermediate", items: ["Power BI / Tableau", "Requirements analysis", "A/B testing basics"] },
      { stage: "Advanced", items: ["Domain expertise", "Strategy", "Leadership"] },
    ],
    color: "#f59e0b",
  },
  digital_marketer: {
    key: "digital_marketer",
    title: "Digital Marketer",
    tagline: "Grow audiences and revenue",
    description:
      "Run performance and brand marketing across SEO, ads, content, and lifecycle channels.",
    skills: ["SEO", "Paid ads", "Analytics", "Copywriting", "Email marketing", "Content strategy"],
    scope: "Every business needs growth — strong demand across sectors and geographies.",
    roadmap: [
      { stage: "Foundations", items: ["Marketing basics", "SEO + copywriting", "Google Analytics"] },
      { stage: "Intermediate", items: ["Paid channels (Google/Meta)", "Conversion optimization", "Attribution"] },
      { stage: "Advanced", items: ["Growth strategy", "Lifecycle marketing", "Team leadership"] },
    ],
    color: "#22c55e",
  },
  product_manager: {
    key: "product_manager",
    title: "Product Manager",
    tagline: "Own the why and the what",
    description:
      "Define product strategy, prioritize roadmaps, and align engineering, design, and business toward outcomes.",
    skills: ["User research", "Prioritization", "Roadmapping", "Data literacy", "Communication", "Business acumen"],
    scope: "High-leverage career path with strong compensation and growth into leadership.",
    roadmap: [
      { stage: "Foundations", items: ["Product thinking", "Basic analytics", "Communication"] },
      { stage: "Intermediate", items: ["Discovery techniques", "Metrics & experimentation", "Strategy frameworks"] },
      { stage: "Advanced", items: ["Vision & OKRs", "Cross-functional leadership", "Platform PM"] },
    ],
    color: "#f97316",
  },
};

export const CAREER_LIST = Object.values(CAREERS);

// ----- Questions (50 total, 10 per category) -----
const w = (obj: Partial<Record<CareerKey, number>>) => obj;

export const QUESTIONS: Question[] = [
  // Aptitude
  { id: "a1", category: "Aptitude", text: "You enjoy breaking down complex problems into smaller steps.", options: [
    { label: "Strongly agree", weights: w({ software_engineer: 3, data_scientist: 3, ai_engineer: 3 }) },
    { label: "Agree", weights: w({ software_engineer: 2, data_scientist: 2 }) },
    { label: "Neutral", weights: w({ business_analyst: 1 }) },
    { label: "Disagree", weights: w({ digital_marketer: 1, ui_ux_designer: 1 }) },
  ]},
  { id: "a2", category: "Aptitude", text: "Math and logic puzzles feel enjoyable.", options: [
    { label: "Love them", weights: w({ data_scientist: 3, ai_engineer: 3, software_engineer: 2 }) },
    { label: "Like them", weights: w({ software_engineer: 2, cloud_engineer: 1 }) },
    { label: "Neutral", weights: w({ business_analyst: 1 }) },
    { label: "Dislike them", weights: w({ ui_ux_designer: 1, digital_marketer: 1 }) },
  ]},
  { id: "a3", category: "Aptitude", text: "You quickly spot patterns in data or systems.", options: [
    { label: "Always", weights: w({ data_scientist: 3, ai_engineer: 2, cyber_security: 2 }) },
    { label: "Often", weights: w({ business_analyst: 2, data_scientist: 1 }) },
    { label: "Sometimes", weights: w({ product_manager: 1 }) },
    { label: "Rarely", weights: w({ digital_marketer: 1 }) },
  ]},
  { id: "a4", category: "Aptitude", text: "You prefer structured, logical thinking over intuition.", options: [
    { label: "Strongly", weights: w({ software_engineer: 2, cyber_security: 2, cloud_engineer: 2 }) },
    { label: "Somewhat", weights: w({ business_analyst: 2 }) },
    { label: "Balanced", weights: w({ product_manager: 2 }) },
    { label: "Prefer intuition", weights: w({ ui_ux_designer: 2, digital_marketer: 2 }) },
  ]},
  { id: "a5", category: "Aptitude", text: "You can hold multiple constraints in your head at once.", options: [
    { label: "Easily", weights: w({ software_engineer: 2, product_manager: 2, cloud_engineer: 2 }) },
    { label: "With effort", weights: w({ business_analyst: 1 }) },
    { label: "Neutral", weights: w({ digital_marketer: 1 }) },
    { label: "Not really", weights: w({ ui_ux_designer: 1 }) },
  ]},
  { id: "a6", category: "Aptitude", text: "You are good at estimating time and complexity.", options: [
    { label: "Very good", weights: w({ product_manager: 3, software_engineer: 2 }) },
    { label: "Okay", weights: w({ business_analyst: 2 }) },
    { label: "Neutral", weights: w({ digital_marketer: 1 }) },
    { label: "Not really", weights: w({ ui_ux_designer: 1 }) },
  ]},
  { id: "a7", category: "Aptitude", text: "You are drawn to spotting bugs and edge cases.", options: [
    { label: "Very much", weights: w({ software_engineer: 3, cyber_security: 3 }) },
    { label: "Often", weights: w({ data_scientist: 1 }) },
    { label: "Neutral", weights: w({ business_analyst: 1 }) },
    { label: "Not really", weights: w({ digital_marketer: 1, ui_ux_designer: 1 }) },
  ]},
  { id: "a8", category: "Aptitude", text: "You enjoy optimizing a process for speed or cost.", options: [
    { label: "Love it", weights: w({ cloud_engineer: 3, software_engineer: 2, business_analyst: 2 }) },
    { label: "Sometimes", weights: w({ product_manager: 1 }) },
    { label: "Neutral", weights: w({ digital_marketer: 1 }) },
    { label: "Prefer people work", weights: w({ ui_ux_designer: 1 }) },
  ]},
  { id: "a9", category: "Aptitude", text: "You can read documentation and learn independently.", options: [
    { label: "Very well", weights: w({ software_engineer: 2, cloud_engineer: 2, ai_engineer: 2 }) },
    { label: "Okay", weights: w({ business_analyst: 1, data_scientist: 1 }) },
    { label: "Neutral", weights: w({ product_manager: 1 }) },
    { label: "Prefer teaching", weights: w({ digital_marketer: 1 }) },
  ]},
  { id: "a10", category: "Aptitude", text: "You enjoy reasoning about probabilities and uncertainty.", options: [
    { label: "Love it", weights: w({ data_scientist: 3, ai_engineer: 2, product_manager: 1 }) },
    { label: "Sometimes", weights: w({ business_analyst: 2 }) },
    { label: "Neutral", weights: w({ digital_marketer: 1 }) },
    { label: "Dislike it", weights: w({ ui_ux_designer: 1 }) },
  ]},

  // Personality
  { id: "p1", category: "Personality", text: "You recharge by:", options: [
    { label: "Time alone / deep work", weights: w({ software_engineer: 2, data_scientist: 2, ai_engineer: 2, cyber_security: 2 }) },
    { label: "Small group discussions", weights: w({ product_manager: 2, business_analyst: 2 }) },
    { label: "Meeting new people", weights: w({ digital_marketer: 2 }) },
    { label: "Mix of both", weights: w({ ui_ux_designer: 2, web_developer: 1 }) },
  ]},
  { id: "p2", category: "Personality", text: "You are more:", options: [
    { label: "Analytical", weights: w({ data_scientist: 3, business_analyst: 2, ai_engineer: 2 }) },
    { label: "Creative", weights: w({ ui_ux_designer: 3, digital_marketer: 2 }) },
    { label: "Strategic", weights: w({ product_manager: 3 }) },
    { label: "Hands-on builder", weights: w({ software_engineer: 3, web_developer: 2 }) },
  ]},
  { id: "p3", category: "Personality", text: "Under pressure, you tend to:", options: [
    { label: "Focus and calm", weights: w({ cyber_security: 3, cloud_engineer: 2, software_engineer: 2 }) },
    { label: "Rally others", weights: w({ product_manager: 3 }) },
    { label: "Push through creatively", weights: w({ ui_ux_designer: 2, digital_marketer: 2 }) },
    { label: "Rely on data", weights: w({ data_scientist: 2, business_analyst: 2 }) },
  ]},
  { id: "p4", category: "Personality", text: "You value:", options: [
    { label: "Depth of expertise", weights: w({ software_engineer: 2, ai_engineer: 2, cyber_security: 2 }) },
    { label: "Breadth across domains", weights: w({ product_manager: 3, business_analyst: 2 }) },
    { label: "Impact on users", weights: w({ ui_ux_designer: 2, digital_marketer: 2, web_developer: 2 }) },
    { label: "Impact on systems", weights: w({ cloud_engineer: 2, software_engineer: 1 }) },
  ]},
  { id: "p5", category: "Personality", text: "You prefer working with:", options: [
    { label: "Code and abstractions", weights: w({ software_engineer: 3, ai_engineer: 2 }) },
    { label: "People and processes", weights: w({ product_manager: 2, digital_marketer: 2 }) },
    { label: "Numbers and models", weights: w({ data_scientist: 3, business_analyst: 2 }) },
    { label: "Visuals and stories", weights: w({ ui_ux_designer: 3, digital_marketer: 1 }) },
  ]},
  { id: "p6", category: "Personality", text: "How comfortable are you with ambiguity?", options: [
    { label: "Thrive in it", weights: w({ product_manager: 3, digital_marketer: 2, ai_engineer: 1 }) },
    { label: "Okay with it", weights: w({ ui_ux_designer: 2, data_scientist: 1 }) },
    { label: "Prefer some clarity", weights: w({ business_analyst: 2, web_developer: 1 }) },
    { label: "Need clear specs", weights: w({ software_engineer: 2, cloud_engineer: 1 }) },
  ]},
  { id: "p7", category: "Personality", text: "You are usually:", options: [
    { label: "The planner", weights: w({ product_manager: 2, business_analyst: 2 }) },
    { label: "The maker", weights: w({ software_engineer: 2, web_developer: 2, ui_ux_designer: 1 }) },
    { label: "The connector", weights: w({ digital_marketer: 2, product_manager: 1 }) },
    { label: "The critic / QA", weights: w({ cyber_security: 2, data_scientist: 1 }) },
  ]},
  { id: "p8", category: "Personality", text: "You enjoy public speaking or presenting.", options: [
    { label: "Yes, a lot", weights: w({ product_manager: 2, digital_marketer: 2 }) },
    { label: "Sometimes", weights: w({ business_analyst: 1, ui_ux_designer: 1 }) },
    { label: "Prefer writing", weights: w({ data_scientist: 1, software_engineer: 1 }) },
    { label: "Avoid it", weights: w({ cyber_security: 1, cloud_engineer: 1 }) },
  ]},
  { id: "p9", category: "Personality", text: "You care about visual details.", options: [
    { label: "Obsessively", weights: w({ ui_ux_designer: 3, web_developer: 2 }) },
    { label: "Somewhat", weights: w({ digital_marketer: 1, product_manager: 1 }) },
    { label: "Neutral", weights: w({ software_engineer: 1 }) },
    { label: "Not really", weights: w({ cloud_engineer: 1, data_scientist: 1 }) },
  ]},
  { id: "p10", category: "Personality", text: "You prefer:", options: [
    { label: "Long-term deep projects", weights: w({ ai_engineer: 2, software_engineer: 2, data_scientist: 2 }) },
    { label: "Short iterative sprints", weights: w({ web_developer: 2, product_manager: 2, digital_marketer: 2 }) },
    { label: "Rapid experiments", weights: w({ digital_marketer: 2, ui_ux_designer: 1 }) },
    { label: "Steady operational work", weights: w({ cloud_engineer: 2, cyber_security: 2, business_analyst: 2 }) },
  ]},

  // Technical
  { id: "t1", category: "Technical", text: "How comfortable are you with programming?", options: [
    { label: "Very comfortable", weights: w({ software_engineer: 3, ai_engineer: 3, data_scientist: 2, web_developer: 2 }) },
    { label: "Comfortable", weights: w({ web_developer: 2, cloud_engineer: 2 }) },
    { label: "Learning", weights: w({ business_analyst: 1, ui_ux_designer: 1 }) },
    { label: "Not my strength", weights: w({ digital_marketer: 2, product_manager: 1 }) },
  ]},
  { id: "t2", category: "Technical", text: "Which appeals more?", options: [
    { label: "Frontend / UI", weights: w({ web_developer: 3, ui_ux_designer: 2 }) },
    { label: "Backend / infra", weights: w({ software_engineer: 2, cloud_engineer: 3 }) },
    { label: "Data / ML", weights: w({ data_scientist: 3, ai_engineer: 3 }) },
    { label: "Security", weights: w({ cyber_security: 3 }) },
  ]},
  { id: "t3", category: "Technical", text: "You enjoy working with databases and queries.", options: [
    { label: "Yes", weights: w({ data_scientist: 3, business_analyst: 2, software_engineer: 1 }) },
    { label: "Sometimes", weights: w({ cloud_engineer: 1, web_developer: 1 }) },
    { label: "Neutral", weights: w({ product_manager: 1 }) },
    { label: "No", weights: w({ ui_ux_designer: 1, digital_marketer: 1 }) },
  ]},
  { id: "t4", category: "Technical", text: "You are curious about how networks and systems work.", options: [
    { label: "Very", weights: w({ cyber_security: 3, cloud_engineer: 3 }) },
    { label: "A little", weights: w({ software_engineer: 1 }) },
    { label: "Neutral", weights: w({ web_developer: 1 }) },
    { label: "Not really", weights: w({ ui_ux_designer: 1, digital_marketer: 1 }) },
  ]},
  { id: "t5", category: "Technical", text: "You enjoy building things people can use.", options: [
    { label: "Yes", weights: w({ web_developer: 3, software_engineer: 2, ui_ux_designer: 2 }) },
    { label: "Sometimes", weights: w({ product_manager: 1 }) },
    { label: "Neutral", weights: w({ data_scientist: 1 }) },
    { label: "Prefer research", weights: w({ ai_engineer: 2, cyber_security: 1 }) },
  ]},
  { id: "t6", category: "Technical", text: "Machine learning excites you.", options: [
    { label: "A lot", weights: w({ ai_engineer: 3, data_scientist: 3 }) },
    { label: "Somewhat", weights: w({ software_engineer: 1 }) },
    { label: "Neutral", weights: w({ product_manager: 1 }) },
    { label: "Not really", weights: w({ ui_ux_designer: 1, digital_marketer: 1 }) },
  ]},
  { id: "t7", category: "Technical", text: "You enjoy design tools like Figma.", options: [
    { label: "Love them", weights: w({ ui_ux_designer: 3, digital_marketer: 1 }) },
    { label: "Use them", weights: w({ web_developer: 1, product_manager: 1 }) },
    { label: "Neutral", weights: w({ business_analyst: 1 }) },
    { label: "Never", weights: w({ cyber_security: 1, cloud_engineer: 1 }) },
  ]},
  { id: "t8", category: "Technical", text: "You are comfortable with the command line / Linux.", options: [
    { label: "Very", weights: w({ cloud_engineer: 3, cyber_security: 2, software_engineer: 2 }) },
    { label: "Somewhat", weights: w({ ai_engineer: 1, data_scientist: 1 }) },
    { label: "Learning", weights: w({ web_developer: 1 }) },
    { label: "Not really", weights: w({ digital_marketer: 1, ui_ux_designer: 1 }) },
  ]},
  { id: "t9", category: "Technical", text: "You enjoy analyzing spreadsheets or dashboards.", options: [
    { label: "Yes", weights: w({ business_analyst: 3, data_scientist: 2, digital_marketer: 2 }) },
    { label: "Sometimes", weights: w({ product_manager: 2 }) },
    { label: "Neutral", weights: w({ web_developer: 1 }) },
    { label: "No", weights: w({ ui_ux_designer: 1 }) },
  ]},
  { id: "t10", category: "Technical", text: "You want to work with cutting-edge AI / LLMs.", options: [
    { label: "Definitely", weights: w({ ai_engineer: 3, data_scientist: 1 }) },
    { label: "Interested", weights: w({ software_engineer: 1, product_manager: 1 }) },
    { label: "Neutral", weights: w({ web_developer: 1 }) },
    { label: "Not really", weights: w({ business_analyst: 1, ui_ux_designer: 1 }) },
  ]},

  // Interests
  { id: "i1", category: "Interests", text: "You are drawn to:", options: [
    { label: "Startups", weights: w({ product_manager: 2, web_developer: 2, digital_marketer: 2 }) },
    { label: "Enterprises", weights: w({ business_analyst: 2, cloud_engineer: 2, cyber_security: 2 }) },
    { label: "Research", weights: w({ ai_engineer: 3, data_scientist: 2 }) },
    { label: "Agencies / studios", weights: w({ ui_ux_designer: 2, digital_marketer: 2 }) },
  ]},
  { id: "i2", category: "Interests", text: "Your dream project would be:", options: [
    { label: "A consumer product", weights: w({ web_developer: 2, ui_ux_designer: 2, product_manager: 2 }) },
    { label: "A big data platform", weights: w({ data_scientist: 2, cloud_engineer: 2 }) },
    { label: "An AI assistant", weights: w({ ai_engineer: 3 }) },
    { label: "A secure system", weights: w({ cyber_security: 3 }) },
  ]},
  { id: "i3", category: "Interests", text: "You follow content about:", options: [
    { label: "Coding & dev tools", weights: w({ software_engineer: 2, web_developer: 2 }) },
    { label: "AI news", weights: w({ ai_engineer: 3, data_scientist: 1 }) },
    { label: "Design & product", weights: w({ ui_ux_designer: 2, product_manager: 2 }) },
    { label: "Business & growth", weights: w({ business_analyst: 2, digital_marketer: 3 }) },
  ]},
  { id: "i4", category: "Interests", text: "You love learning about:", options: [
    { label: "Statistics", weights: w({ data_scientist: 3 }) },
    { label: "Human behavior", weights: w({ ui_ux_designer: 2, digital_marketer: 2, product_manager: 1 }) },
    { label: "Networks", weights: w({ cyber_security: 2, cloud_engineer: 2 }) },
    { label: "Systems architecture", weights: w({ software_engineer: 2, cloud_engineer: 1 }) },
  ]},
  { id: "i5", category: "Interests", text: "You'd rather:", options: [
    { label: "Ship a feature", weights: w({ web_developer: 2, software_engineer: 2 }) },
    { label: "Run an experiment", weights: w({ data_scientist: 2, digital_marketer: 2, product_manager: 1 }) },
    { label: "Design a flow", weights: w({ ui_ux_designer: 3 }) },
    { label: "Investigate an incident", weights: w({ cyber_security: 3 }) },
  ]},
  { id: "i6", category: "Interests", text: "You enjoy writing.", options: [
    { label: "Blog / marketing style", weights: w({ digital_marketer: 3, product_manager: 1 }) },
    { label: "Technical docs", weights: w({ software_engineer: 1, cloud_engineer: 1 }) },
    { label: "Research reports", weights: w({ data_scientist: 2, business_analyst: 2 }) },
    { label: "Not really", weights: w({ web_developer: 1 }) },
  ]},
  { id: "i7", category: "Interests", text: "You are excited by:", options: [
    { label: "Automating things", weights: w({ software_engineer: 2, cloud_engineer: 2 }) },
    { label: "Understanding users", weights: w({ ui_ux_designer: 2, product_manager: 2 }) },
    { label: "Predicting outcomes", weights: w({ data_scientist: 3, ai_engineer: 1 }) },
    { label: "Protecting information", weights: w({ cyber_security: 3 }) },
  ]},
  { id: "i8", category: "Interests", text: "Your ideal deliverable is:", options: [
    { label: "A working app", weights: w({ web_developer: 3, software_engineer: 2 }) },
    { label: "A polished design", weights: w({ ui_ux_designer: 3 }) },
    { label: "A dashboard / report", weights: w({ business_analyst: 3, data_scientist: 2 }) },
    { label: "A growth campaign", weights: w({ digital_marketer: 3 }) },
  ]},
  { id: "i9", category: "Interests", text: "You gravitate toward:", options: [
    { label: "New tech", weights: w({ ai_engineer: 2, software_engineer: 1 }) },
    { label: "Stable systems", weights: w({ cloud_engineer: 2, cyber_security: 2 }) },
    { label: "Creative work", weights: w({ ui_ux_designer: 2, digital_marketer: 2 }) },
    { label: "Business strategy", weights: w({ product_manager: 3, business_analyst: 2 }) },
  ]},
  { id: "i10", category: "Interests", text: "You'd enjoy mentoring in:", options: [
    { label: "Code", weights: w({ software_engineer: 2, web_developer: 1 }) },
    { label: "Design", weights: w({ ui_ux_designer: 2 }) },
    { label: "Analytics", weights: w({ data_scientist: 2, business_analyst: 1 }) },
    { label: "Product / marketing", weights: w({ product_manager: 2, digital_marketer: 2 }) },
  ]},

  // Soft Skills
  { id: "s1", category: "Soft Skills", text: "You communicate ideas clearly in writing.", options: [
    { label: "Yes", weights: w({ product_manager: 2, business_analyst: 2, digital_marketer: 2 }) },
    { label: "Working on it", weights: w({ software_engineer: 1, data_scientist: 1 }) },
    { label: "Neutral", weights: w({ web_developer: 1 }) },
    { label: "Prefer visuals", weights: w({ ui_ux_designer: 2 }) },
  ]},
  { id: "s2", category: "Soft Skills", text: "You give and receive feedback well.", options: [
    { label: "Very well", weights: w({ product_manager: 2, ui_ux_designer: 2 }) },
    { label: "Fine", weights: w({ web_developer: 1, business_analyst: 1 }) },
    { label: "Neutral", weights: w({ software_engineer: 1 }) },
    { label: "Prefer solo work", weights: w({ cyber_security: 1, ai_engineer: 1 }) },
  ]},
  { id: "s3", category: "Soft Skills", text: "You can lead a small group toward a goal.", options: [
    { label: "Naturally", weights: w({ product_manager: 3, business_analyst: 1 }) },
    { label: "With prep", weights: w({ digital_marketer: 1 }) },
    { label: "Neutral", weights: w({ ui_ux_designer: 1 }) },
    { label: "Prefer contributing", weights: w({ software_engineer: 2, data_scientist: 1 }) },
  ]},
  { id: "s4", category: "Soft Skills", text: "You are empathetic to users' problems.", options: [
    { label: "Very", weights: w({ ui_ux_designer: 3, product_manager: 2 }) },
    { label: "Somewhat", weights: w({ web_developer: 1, digital_marketer: 1 }) },
    { label: "Neutral", weights: w({ business_analyst: 1 }) },
    { label: "Prefer systems", weights: w({ cloud_engineer: 1, cyber_security: 1 }) },
  ]},
  { id: "s5", category: "Soft Skills", text: "You stay curious and keep learning.", options: [
    { label: "Always", weights: w({ ai_engineer: 2, software_engineer: 1, data_scientist: 1 }) },
    { label: "Often", weights: w({ web_developer: 1, product_manager: 1 }) },
    { label: "Neutral", weights: w({ business_analyst: 1 }) },
    { label: "Prefer mastery", weights: w({ cyber_security: 1 }) },
  ]},
  { id: "s6", category: "Soft Skills", text: "You handle deadlines and pressure well.", options: [
    { label: "Yes", weights: w({ product_manager: 2, digital_marketer: 2, cloud_engineer: 1 }) },
    { label: "Mostly", weights: w({ software_engineer: 1, business_analyst: 1 }) },
    { label: "Neutral", weights: w({ web_developer: 1 }) },
    { label: "Prefer steady pace", weights: w({ ui_ux_designer: 1, data_scientist: 1 }) },
  ]},
  { id: "s7", category: "Soft Skills", text: "You collaborate across disciplines easily.", options: [
    { label: "Yes", weights: w({ product_manager: 2, ui_ux_designer: 2 }) },
    { label: "Somewhat", weights: w({ web_developer: 1, business_analyst: 1 }) },
    { label: "Neutral", weights: w({ software_engineer: 1 }) },
    { label: "Prefer specialists", weights: w({ cyber_security: 1, ai_engineer: 1 }) },
  ]},
  { id: "s8", category: "Soft Skills", text: "You explain complex ideas simply.", options: [
    { label: "Yes", weights: w({ product_manager: 2, digital_marketer: 2, business_analyst: 2 }) },
    { label: "Sometimes", weights: w({ ui_ux_designer: 1, web_developer: 1 }) },
    { label: "Neutral", weights: w({ software_engineer: 1 }) },
    { label: "Prefer details", weights: w({ ai_engineer: 1, data_scientist: 1 }) },
  ]},
  { id: "s9", category: "Soft Skills", text: "You are organized and detail-oriented.", options: [
    { label: "Very", weights: w({ business_analyst: 2, cloud_engineer: 2, cyber_security: 2 }) },
    { label: "Mostly", weights: w({ software_engineer: 1, product_manager: 1 }) },
    { label: "Neutral", weights: w({ web_developer: 1 }) },
    { label: "Prefer big picture", weights: w({ ui_ux_designer: 1, digital_marketer: 1 }) },
  ]},
  { id: "s10", category: "Soft Skills", text: "You persist through failure and iterate.", options: [
    { label: "Always", weights: w({ software_engineer: 2, ai_engineer: 2, digital_marketer: 2 }) },
    { label: "Often", weights: w({ product_manager: 1, web_developer: 1, data_scientist: 1 }) },
    { label: "Neutral", weights: w({ business_analyst: 1 }) },
    { label: "Prefer sure bets", weights: w({ cloud_engineer: 1, cyber_security: 1 }) },
  ]},
];

export const CATEGORIES: Category[] = ["Aptitude", "Personality", "Technical", "Interests", "Soft Skills"];

export function scoreAnswers(answers: Record<string, number>): { key: CareerKey; score: number }[] {
  const totals: Record<CareerKey, number> = {
    software_engineer: 0, data_scientist: 0, ai_engineer: 0, web_developer: 0,
    ui_ux_designer: 0, cyber_security: 0, cloud_engineer: 0, business_analyst: 0,
    digital_marketer: 0, product_manager: 0,
  };
  for (const q of QUESTIONS) {
    const idx = answers[q.id];
    if (idx == null) continue;
    const opt = q.options[idx];
    if (!opt) continue;
    for (const [k, v] of Object.entries(opt.weights)) {
      totals[k as CareerKey] += v as number;
    }
  }
  const max = Math.max(...Object.values(totals), 1);
  return Object.entries(totals)
    .map(([key, score]) => ({ key: key as CareerKey, score: Math.round((score / max) * 100) }))
    .sort((a, b) => b.score - a.score);
}
