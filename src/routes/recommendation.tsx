import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { Shell } from "@/components/Shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CAREERS } from "@/lib/appData";
import { store } from "@/lib/storage";
import { Sparkles, Target, Route as RouteIcon, TrendingUp, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/recommendation")({
  head: () => ({
    meta: [
      { title: "Your Career Recommendations — CareerCompass AI" },
      { name: "description", content: "AI-powered career recommendations, skills, future scope, and learning roadmap based on your assessment." },
      { property: "og:title", content: "Your Career Recommendations — CareerCompass AI" },
      { property: "og:description", content: "See which careers match you and how to get there." },
    ],
  }),
  component: Recommendation,
});

function Recommendation() {
  const latest = useMemo(() => (typeof window !== "undefined" ? store.latestAssessment() : null), []);

  if (!latest) {
    return (
      <Shell hero>
        <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
          <div className="glass rounded-3xl p-10">
            <Sparkles className="mx-auto h-10 w-10 text-primary" />
            <h1 className="mt-4 text-2xl font-bold">Take the assessment first</h1>
            <p className="mt-2 text-muted-foreground">Your recommendations will appear here after you complete the assessment.</p>
            <Link to="/assessment"><Button className="mt-6 gradient-primary text-white shadow-glow">Start assessment</Button></Link>
          </div>
        </section>
      </Shell>
    );
  }

  const top3 = latest.ranking.slice(0, 3).map((r) => ({ ...r, career: CAREERS[r.key] }));
  const others = latest.ranking.slice(3).map((r) => ({ ...r, career: CAREERS[r.key] }));

  return (
    <Shell hero>
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-8 sm:px-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> AI-generated matches
          </div>
          <h1 className="mt-4 text-4xl font-black sm:text-5xl">
            Your top career <span className="text-gradient">matches</span>
          </h1>
          <p className="mt-3 text-muted-foreground">Based on your assessment answers, here are the roles that fit you best.</p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {top3.map((r, i) => (
            <Card key={r.key} className={`glass relative overflow-hidden border-transparent ${i === 0 ? "shadow-glow" : ""}`}>
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-20 blur-2xl" style={{ background: r.career.color }} />
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge className="gradient-primary text-white">#{i + 1} match</Badge>
                  <div className="text-right">
                    <div className="text-3xl font-black text-gradient">{r.score}</div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">match score</div>
                  </div>
                </div>
                <CardTitle className="mt-3 text-2xl">{r.career.title}</CardTitle>
                <CardDescription>{r.career.tagline}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{r.career.description}</p>

                <div>
                  <h4 className="mb-2 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <Target className="h-3.5 w-3.5" /> Required Skills
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {r.career.skills.map((s) => <Badge key={s} variant="secondary">{s}</Badge>)}
                  </div>
                </div>

                <div>
                  <h4 className="mb-1 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <TrendingUp className="h-3.5 w-3.5" /> Future Scope
                  </h4>
                  <p className="text-sm text-muted-foreground">{r.career.scope}</p>
                </div>

                <div>
                  <h4 className="mb-2 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    <RouteIcon className="h-3.5 w-3.5" /> Learning Roadmap
                  </h4>
                  <ol className="space-y-2 text-sm">
                    {r.career.roadmap.map((s, idx) => (
                      <li key={s.stage} className="rounded-lg border border-primary/20 bg-primary/5 p-3">
                        <div className="text-xs font-semibold text-primary">Stage {idx + 1} · {s.stage}</div>
                        <div className="mt-1 text-muted-foreground">{s.items.join(" · ")}</div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex gap-2 pt-2">
                  <Link to="/skill-gap" onClick={() => store.saveTargetCareer(r.key)} className="flex-1">
                    <Button variant="outline" className="w-full glass">Skill gap</Button>
                  </Link>
                  <Link to="/dashboard" className="flex-1">
                    <Button className="w-full gradient-primary text-white">
                      Dashboard <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <h2 className="text-xl font-bold">Other careers to consider</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((r) => (
              <div key={r.key} className="glass flex items-center justify-between rounded-xl p-4">
                <div>
                  <div className="text-sm font-semibold">{r.career.title}</div>
                  <div className="text-xs text-muted-foreground">{r.career.tagline}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-gradient">{r.score}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
