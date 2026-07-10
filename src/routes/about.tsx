import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/Shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Sparkles, ShieldCheck, HeartHandshake, LineChart, GraduationCap } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — CareerCompass AI" },
      { name: "description", content: "Learn how CareerCompass AI helps students and job seekers with AI-powered career guidance and resume analysis." },
      { property: "og:title", content: "About — CareerCompass AI" },
      { property: "og:description", content: "Our mission, objectives, and how AI powers your career journey." },
    ],
  }),
  component: About,
});

const objectives = [
  { icon: Target, title: "Personalized guidance", desc: "Match every learner to careers that fit their strengths, not generic advice." },
  { icon: LineChart, title: "Measurable growth", desc: "Turn vague ambition into concrete skills, roadmaps, and progress." },
  { icon: GraduationCap, title: "Ready for real work", desc: "Bridge the gap between education and industry expectations." },
  { icon: ShieldCheck, title: "Trust & privacy", desc: "Everything runs client-side. Your answers and resume never leave your browser." },
];

function About() {
  return (
    <Shell hero>
      <section className="mx-auto max-w-5xl px-4 pt-20 pb-10 sm:px-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> About the platform
          </div>
          <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">
            Careers, made <span className="text-gradient">clearer</span>.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            CareerCompass AI is a modern, AI-assisted platform that helps students and job seekers
            discover careers that match their aptitude, personality, and interests — and gives them a
            practical roadmap and resume feedback to get there.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="glass rounded-3xl p-8 sm:p-12">
          <h2 className="text-2xl font-bold">Our mission</h2>
          <p className="mt-3 text-muted-foreground">
            Traditional career advice is generic, slow, and one-size-fits-all. We believe every person
            deserves guidance that adapts to who they are. Our mission is to make personalized,
            data-informed career direction accessible to everyone — from a first-year student to a
            professional considering a switch.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <h2 className="text-2xl font-bold">Objectives</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {objectives.map((o) => (
            <Card key={o.title} className="glass border-transparent">
              <CardHeader>
                <div className="grid h-11 w-11 place-items-center rounded-xl gradient-primary text-white shadow-glow">
                  <o.icon className="h-5 w-5" />
                </div>
                <CardTitle className="mt-3">{o.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{o.desc}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="glass rounded-3xl p-8 sm:p-12">
          <h2 className="text-2xl font-bold flex items-center gap-2"><HeartHandshake className="h-6 w-6 text-primary" /> How AI helps you</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-3 text-sm">
            <div>
              <h3 className="font-semibold">1. Assess</h3>
              <p className="mt-1 text-muted-foreground">A 5-part assessment measures signals from aptitude, personality, interests, technical familiarity, and soft skills.</p>
            </div>
            <div>
              <h3 className="font-semibold">2. Match</h3>
              <p className="mt-1 text-muted-foreground">A scoring model ranks 10 modern careers based on your answers, with rich profiles for each.</p>
            </div>
            <div>
              <h3 className="font-semibold">3. Improve</h3>
              <p className="mt-1 text-muted-foreground">Upload your resume — get a score, strengths, gaps, and a targeted learning roadmap.</p>
            </div>
          </div>
          <div className="mt-8">
            <Link to="/assessment">
              <Button className="gradient-primary text-white shadow-glow">Start your journey</Button>
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
