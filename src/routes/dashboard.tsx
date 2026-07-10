import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { Shell } from "@/components/Shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CAREERS } from "@/lib/appData";
import { store } from "@/lib/storage";
import {
  Bar, BarChart, CartesianGrid, Cell, Legend, PolarAngleAxis, PolarGrid, Radar,
  RadarChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { Download, FileText, GraduationCap, Sparkles, Target, TrendingUp } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — CareerCompass AI" },
      { name: "description", content: "Your personal dashboard: assessment summary, career matches, resume score, and skill gap." },
      { property: "og:title", content: "Dashboard — CareerCompass AI" },
      { property: "og:description", content: "Track your career journey in one place." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const latest = useMemo(() => (typeof window !== "undefined" ? store.latestAssessment() : null), []);
  const resume = useMemo(() => (typeof window !== "undefined" ? store.resume() : null), []);
  const history = useMemo(() => (typeof window !== "undefined" ? store.assessments() : []), []);
  const targetKey = useMemo(() => (typeof window !== "undefined" ? store.targetCareer() : null), []);
  const target = targetKey ? CAREERS[targetKey] : latest ? CAREERS[latest.topCareer] : null;

  const rankingData = latest
    ? latest.ranking.map((r) => ({ name: CAREERS[r.key].title, score: r.score, color: CAREERS[r.key].color }))
    : [];

  const radarData = target
    ? (() => {
        const have = new Set((resume?.skills ?? []).map((s) => s.toLowerCase()));
        return target.skills.map((s) => {
          const found = [...have].some((r) => r.includes(s.toLowerCase()) || s.toLowerCase().includes(r));
          return { skill: s.length > 14 ? s.slice(0, 12) + "…" : s, you: found ? 100 : 30, target: 100 };
        });
      })()
    : [];

  const historyChart = history.slice().reverse().map((h, i) => ({
    name: `#${i + 1}`,
    top: h.ranking[0]?.score ?? 0,
  }));

  const downloadReport = () => {
    if (!latest && !resume) {
      toast.error("Complete an assessment or resume analysis first.");
      return;
    }
    const html = buildReportHtml({ latest, resume, target });
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `careercompass-report-${new Date().toISOString().slice(0, 10)}.html`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Report downloaded — open the HTML file and Print → Save as PDF.");
  };

  return (
    <Shell hero>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> Your dashboard
            </div>
            <h1 className="mt-3 text-3xl font-black sm:text-4xl">Welcome back 👋</h1>
            <p className="text-muted-foreground">A snapshot of your career journey.</p>
          </div>
          <Button onClick={downloadReport} className="gradient-primary text-white shadow-glow">
            <Download className="mr-2 h-4 w-4" /> Download report
          </Button>
        </div>

        {/* KPI cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Kpi icon={Target} label="Top match" value={target?.title ?? "—"} sub={latest ? `${latest.ranking[0].score}/100 score` : "Take assessment"} />
          <Kpi icon={FileText} label="Resume score" value={resume ? `${resume.score}/100` : "—"} sub={resume ? resume.fileName : "Upload resume"} />
          <Kpi icon={GraduationCap} label="Skills detected" value={resume ? String(resume.skills.length) : "—"} sub={resume ? "From your resume" : "—"} />
          <Kpi icon={TrendingUp} label="Assessments" value={String(history.length)} sub={history.length ? "Saved in history" : "None yet"} />
        </div>

        {/* Charts row */}
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <Card className="glass border-transparent lg:col-span-2">
            <CardHeader>
              <CardTitle>Career match ranking</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              {rankingData.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rankingData} layout="vertical" margin={{ left: 30, right: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis type="number" domain={[0, 100]} stroke="var(--muted-foreground)" fontSize={12} />
                    <YAxis type="category" dataKey="name" stroke="var(--muted-foreground)" fontSize={12} width={130} />
                    <Tooltip cursor={{ fill: "var(--accent)" }} contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                    <Bar dataKey="score" radius={[0, 8, 8, 0]}>
                      {rankingData.map((d, i) => <Cell key={i} fill={d.color} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : <Empty text="Take the assessment to see matches." />}
            </CardContent>
          </Card>

          <Card className="glass border-transparent">
            <CardHeader>
              <CardTitle>Skills vs. {target?.title ?? "target"}</CardTitle>
            </CardHeader>
            <CardContent className="h-80">
              {radarData.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="var(--border)" />
                    <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} />
                    <Radar name="Target" dataKey="target" stroke="var(--chart-2)" fill="var(--chart-2)" fillOpacity={0.15} />
                    <Radar name="You" dataKey="you" stroke="var(--chart-1)" fill="var(--chart-1)" fillOpacity={0.5} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                  </RadarChart>
                </ResponsiveContainer>
              ) : <Empty text="Pick a target career and upload resume." />}
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <Card className="glass border-transparent">
            <CardHeader><CardTitle>Assessment history</CardTitle></CardHeader>
            <CardContent className="h-64">
              {historyChart.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={historyChart}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} />
                    <YAxis domain={[0, 100]} stroke="var(--muted-foreground)" fontSize={12} />
                    <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                    <Bar dataKey="top" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : <Empty text="No previous assessments." />}
            </CardContent>
          </Card>

          <Card className="glass border-transparent lg:col-span-2">
            <CardHeader><CardTitle>Skill gap summary</CardTitle></CardHeader>
            <CardContent>
              {target ? (
                <>
                  <p className="text-sm text-muted-foreground">Targeting <span className="font-semibold text-foreground">{target.title}</span></p>
                  <div className="mt-3 space-y-3">
                    {target.skills.map((s) => {
                      const have = new Set((resume?.skills ?? []).map((x) => x.toLowerCase()));
                      const match = [...have].some((r) => r.includes(s.toLowerCase()) || s.toLowerCase().includes(r));
                      return (
                        <div key={s}>
                          <div className="flex items-center justify-between text-sm">
                            <span>{s}</span>
                            <Badge variant={match ? "secondary" : "outline"}>{match ? "You have it" : "Missing"}</Badge>
                          </div>
                          <Progress value={match ? 100 : 25} className="mt-1 h-1.5" />
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Link to="/skill-gap"><Button variant="outline" className="glass">Open skill gap</Button></Link>
                    <Link to="/recommendation"><Button className="gradient-primary text-white">See recommendations</Button></Link>
                  </div>
                </>
              ) : <Empty text="Take the assessment to set a target career." />}
            </CardContent>
          </Card>
        </div>
      </section>
    </Shell>
  );
}

function Kpi({ icon: Icon, label, value, sub }: { icon: typeof Target; label: string; value: string; sub: string }) {
  return (
    <Card className="glass border-transparent">
      <CardContent className="p-5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          {label} <span className="grid h-8 w-8 place-items-center rounded-lg gradient-primary text-white"><Icon className="h-4 w-4" /></span>
        </div>
        <div className="mt-2 truncate text-2xl font-black text-gradient">{value}</div>
        <div className="text-xs text-muted-foreground">{sub}</div>
      </CardContent>
    </Card>
  );
}

function Empty({ text }: { text: string }) {
  return <div className="flex h-full items-center justify-center text-sm text-muted-foreground">{text}</div>;
}

function buildReportHtml(data: {
  latest: ReturnType<typeof store.latestAssessment>;
  resume: ReturnType<typeof store.resume>;
  target: ReturnType<typeof CAREERS extends Record<string, infer T> ? () => T | null : never> | null;
}) {
  const { latest, resume, target } = data as any;
  const rows = (latest?.ranking ?? [])
    .map((r: any) => `<tr><td>${CAREERS[r.key as keyof typeof CAREERS].title}</td><td>${r.score}/100</td></tr>`)
    .join("");
  return `<!doctype html><html><head><meta charset="utf-8"/><title>CareerCompass Report</title>
  <style>
    body{font-family:system-ui,sans-serif;color:#111;max-width:780px;margin:40px auto;padding:0 24px;}
    h1{background:linear-gradient(135deg,#7c3aed,#2563eb);-webkit-background-clip:text;color:transparent;}
    h2{margin-top:32px;border-bottom:1px solid #eee;padding-bottom:6px;}
    table{width:100%;border-collapse:collapse;margin-top:8px;}
    td,th{border:1px solid #eee;padding:8px;text-align:left;font-size:14px;}
    .tag{display:inline-block;background:#f1f5f9;border-radius:999px;padding:2px 10px;font-size:12px;margin:2px;}
    .muted{color:#666;font-size:13px;}
  </style></head><body>
  <h1>CareerCompass AI — Career Report</h1>
  <p class="muted">Generated ${new Date().toLocaleString()}</p>
  ${target ? `<h2>Target Career</h2><p><strong>${target.title}</strong> — ${target.tagline}</p><p class="muted">${target.description}</p>` : ""}
  ${latest ? `<h2>Career Match Ranking</h2><table><tr><th>Career</th><th>Score</th></tr>${rows}</table>` : ""}
  ${resume ? `<h2>Resume Analysis</h2>
    <p><strong>Score:</strong> ${resume.score}/100 (${resume.fileName})</p>
    <p><strong>Skills:</strong> ${resume.skills.map((s: string) => `<span class="tag">${s}</span>`).join("")}</p>
    <p><strong>Strengths:</strong></p><ul>${resume.strengths.map((s: string) => `<li>${s}</li>`).join("")}</ul>
    <p><strong>Weaknesses:</strong></p><ul>${resume.weaknesses.map((s: string) => `<li>${s}</li>`).join("")}</ul>
    <p><strong>Suggestions:</strong></p><ul>${resume.suggestions.map((s: string) => `<li>${s}</li>`).join("")}</ul>` : ""}
  <p class="muted" style="margin-top:32px;">Open this file and use Print → Save as PDF.</p>
  </body></html>`;
}
