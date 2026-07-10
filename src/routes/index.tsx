import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/Shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Sparkles, Brain, FileText, Target, LineChart, Rocket, ShieldCheck,
  BadgeCheck, ArrowRight, Compass, Gauge, GraduationCap,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CareerCompass AI — Smart Career Guidance & Resume Analyzer" },
      { name: "description", content: "AI-powered career assessments, tailored recommendations, and resume insights to help students and job seekers find their path." },
    ],
  }),
  component: Home,
});

const features = [
  { icon: Brain, title: "AI Career Assessment", desc: "5-part evaluation across aptitude, personality, technical skills, interests, and soft skills." },
  { icon: Target, title: "Career Recommendations", desc: "Get matched with careers backed by descriptions, skills, and future scope." },
  { icon: FileText, title: "Resume Analyzer", desc: "Upload your resume and get a score, strengths, weaknesses, and rewrites." },
  { icon: Gauge, title: "Skill Gap Analysis", desc: "Compare your skills to your target role and see what to learn next." },
  { icon: LineChart, title: "Personal Dashboard", desc: "Track progress with charts, history, and downloadable reports." },
  { icon: ShieldCheck, title: "Private by Design", desc: "Everything runs locally in your browser — your data stays yours." },
];

const benefits = {
  guidance: [
    "Personalized career matches based on real signals",
    "Clear roadmap from beginner to advanced",
    "Skills, salary outlook and future scope, side-by-side",
    "Save history and revisit results anytime",
  ],
  resume: [
    "Instant resume score out of 100",
    "Section-by-section breakdown",
    "Strengths, weaknesses, and rewrite suggestions",
    "Compare against your target career",
  ],
};

function Home() {
  return (
    <Shell hero>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/25 blur-3xl animate-blob" />
          <div className="absolute top-40 -right-16 h-96 w-96 rounded-full bg-secondary/25 blur-3xl animate-blob" style={{ animationDelay: "3s" }} />
        </div>
        <div className="mx-auto max-w-7xl px-4 pt-20 pb-24 sm:px-6 lg:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> AI-powered career copilot
            </div>
            <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-6xl">
              Find the career that <span className="text-gradient">actually fits you</span>.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              CareerCompass AI turns a short assessment and your resume into a personalized
              roadmap — matched careers, missing skills, and a resume score in minutes.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/assessment">
                <Button size="lg" className="gradient-primary text-white shadow-glow hover:opacity-95">
                  Start free assessment <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/resume">
                <Button size="lg" variant="outline" className="glass">
                  Analyze my resume
                </Button>
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-primary" /> 50 smart questions</span>
              <span className="inline-flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-primary" /> 10 curated careers</span>
              <span className="inline-flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-primary" /> Private & offline-ready</span>
            </div>
          </div>

          {/* Floating cards preview */}
          <div className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-3">
            {[
              { icon: Compass, title: "Best match", value: "AI Engineer", sub: "Score 92 / 100" },
              { icon: FileText, title: "Resume", value: "78", sub: "Above average" },
              { icon: GraduationCap, title: "Learning", value: "3 skills", sub: "To unlock next role" },
            ].map((c, i) => (
              <div key={c.title} className="glass rounded-2xl p-5 animate-float" style={{ animationDelay: `${i * 0.6}s` }}>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  {c.title} <c.icon className="h-4 w-4" />
                </div>
                <div className="mt-2 text-2xl font-bold text-gradient">{c.value}</div>
                <div className="text-xs text-muted-foreground">{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Everything you need in one place</h2>
          <p className="mt-3 text-muted-foreground">From discovery to action — a modern toolkit built for how careers work today.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="glass border-transparent transition-transform hover:-translate-y-1">
              <CardHeader>
                <div className="grid h-11 w-11 place-items-center rounded-xl gradient-primary text-white shadow-glow">
                  <f.icon className="h-5 w-5" />
                </div>
                <CardTitle className="mt-4">{f.title}</CardTitle>
                <CardDescription>{f.desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass relative overflow-hidden rounded-3xl p-8">
            <Rocket className="absolute -right-6 -top-6 h-32 w-32 text-primary/10" />
            <h3 className="text-2xl font-bold">Career guidance benefits</h3>
            <ul className="mt-6 space-y-3 text-sm">
              {benefits.guidance.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> <span>{b}</span>
                </li>
              ))}
            </ul>
            <Link to="/assessment" className="mt-6 inline-block">
              <Button className="gradient-primary text-white">Take the assessment</Button>
            </Link>
          </div>
          <div className="glass relative overflow-hidden rounded-3xl p-8">
            <FileText className="absolute -right-6 -top-6 h-32 w-32 text-secondary/10" />
            <h3 className="text-2xl font-bold">Resume analyzer benefits</h3>
            <ul className="mt-6 space-y-3 text-sm">
              {benefits.resume.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> <span>{b}</span>
                </li>
              ))}
            </ul>
            <Link to="/resume" className="mt-6 inline-block">
              <Button variant="outline" className="glass">Analyze my resume</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
        <div className="glass relative overflow-hidden rounded-3xl p-10 text-center shadow-glow">
          <div className="pointer-events-none absolute inset-0 -z-10 gradient-primary opacity-20" />
          <h3 className="text-3xl font-bold sm:text-4xl">Your career, mapped in minutes</h3>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Take the assessment, upload your resume, and get a personalized action plan.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/assessment"><Button size="lg" className="gradient-primary text-white shadow-glow">Get started free</Button></Link>
            <Link to="/dashboard"><Button size="lg" variant="outline" className="glass">View dashboard</Button></Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
