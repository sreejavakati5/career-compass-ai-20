import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shell } from "@/components/Shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CAREERS, CAREER_LIST, type CareerKey } from "@/lib/appData";
import { store } from "@/lib/storage";
import { Sparkles, CheckCircle2, XCircle, BookOpen } from "lucide-react";

export const Route = createFileRoute("/skill-gap")({
  head: () => ({
    meta: [
      { title: "Skill Gap Analysis — CareerCompass AI" },
      { name: "description", content: "Compare your resume skills to your target career and get a personalized learning path." },
      { property: "og:title", content: "Skill Gap Analysis — CareerCompass AI" },
      { property: "og:description", content: "Discover the skills you need to reach your target role." },
    ],
  }),
  component: SkillGap,
});

function SkillGap() {
  const initialTarget: CareerKey =
    (typeof window !== "undefined" ? store.targetCareer() : null) ??
    (typeof window !== "undefined" ? store.latestAssessment()?.topCareer : null) ??
    "software_engineer";
  const [target, setTarget] = useState<CareerKey>(initialTarget);

  const resume = useMemo(() => (typeof window !== "undefined" ? store.resume() : null), []);
  const career = CAREERS[target];

  const resumeSkills = useMemo(
    () => new Set((resume?.skills ?? []).map((s) => s.toLowerCase())),
    [resume],
  );

  const have: string[] = [];
  const missing: string[] = [];
  for (const s of career.skills) {
    const found = [...resumeSkills].some((r) => r.includes(s.toLowerCase()) || s.toLowerCase().includes(r));
    if (found) have.push(s); else missing.push(s);
  }
  const percent = Math.round((have.length / career.skills.length) * 100);

  const learningPaths: Record<string, string> = {
    "Python": "Python for Everybody (Coursera)",
    "SQL": "SQLBolt · Mode Analytics SQL tutorial",
    "React": "react.dev learn · Full-stack React on Frontend Masters",
    "Figma": "Figma Learn · Refactoring UI",
    "AWS": "AWS Cloud Practitioner · A Cloud Guru",
    "Docker": "Docker docs · Play with Docker",
    "Kubernetes": "Kubernetes.io tutorials · KodeKloud",
    "Data Structures": "NeetCode 150 · CLRS",
    "Statistics": "StatQuest on YouTube",
    "SEO": "Ahrefs SEO course · Google SEO Starter Guide",
  };

  return (
    <Shell hero>
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Skill Gap Analysis
          </div>
          <h1 className="mt-4 text-4xl font-black sm:text-5xl">
            What's between you and <span className="text-gradient">your goal</span>?
          </h1>
          <p className="mt-3 text-muted-foreground">Compare your resume skills with your target career.</p>
        </div>

        <Card className="glass mt-8 border-transparent">
          <CardHeader>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <CardTitle>Target career</CardTitle>
                <p className="mt-1 text-sm text-muted-foreground">Pick the role you want to grow into.</p>
              </div>
              <Select value={target} onValueChange={(v) => { setTarget(v as CareerKey); store.saveTargetCareer(v as CareerKey); }}>
                <SelectTrigger className="w-64"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {CAREER_LIST.map((c) => <SelectItem key={c.key} value={c.key}>{c.title}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            {!resume && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">
                No resume analyzed yet. <Link to="/resume" className="font-semibold underline">Upload your resume</Link> to see personalized gaps.
              </div>
            )}

            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="font-semibold">Skill match for {career.title}</span>
              <span className="text-muted-foreground">{have.length} / {career.skills.length} skills · {percent}%</span>
            </div>
            <Progress value={percent} className="mt-2 h-2" />
          </CardContent>
        </Card>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Card className="glass border-transparent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-emerald-500">
                <CheckCircle2 className="h-5 w-5" /> Skills you already have
              </CardTitle>
            </CardHeader>
            <CardContent>
              {have.length ? (
                <div className="flex flex-wrap gap-1.5">{have.map((s) => <Badge key={s} variant="secondary">{s}</Badge>)}</div>
              ) : <p className="text-sm text-muted-foreground">Upload your resume to detect matching skills.</p>}
            </CardContent>
          </Card>

          <Card className="glass border-transparent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-amber-500">
                <XCircle className="h-5 w-5" /> Missing skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              {missing.length ? (
                <div className="flex flex-wrap gap-1.5">{missing.map((s) => <Badge key={s} className="bg-amber-500/20 text-amber-700 dark:text-amber-300">{s}</Badge>)}</div>
              ) : <p className="text-sm text-muted-foreground">Nice — you cover the core skills!</p>}
            </CardContent>
          </Card>
        </div>

        <Card className="glass mt-6 border-transparent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BookOpen className="h-5 w-5 text-primary" /> Recommended learning path</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {missing.length === 0 && <p className="text-sm text-muted-foreground">Focus on advanced topics in {career.title}:</p>}
              {(missing.length ? missing : career.skills).map((s, i) => (
                <li key={s} className="flex items-center justify-between gap-3 rounded-xl border p-3">
                  <div>
                    <div className="text-sm font-semibold">Step {i + 1} · {s}</div>
                    <div className="text-xs text-muted-foreground">{learningPaths[s] ?? "Search on Coursera, freeCodeCamp, or YouTube for a strong starter course."}</div>
                  </div>
                  <Badge variant="outline">{missing.length ? "To learn" : "Deepen"}</Badge>
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <Link to="/dashboard"><Button className="gradient-primary text-white shadow-glow">See on dashboard</Button></Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </Shell>
  );
}
