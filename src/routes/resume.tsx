import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/Shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { analyzeResumeText, extractTextFromFile } from "@/lib/resumeAnalyzer";
import { store, type ResumeAnalysis } from "@/lib/storage";
import { toast } from "sonner";
import { Upload, FileText, Sparkles, CheckCircle2, AlertTriangle, Lightbulb, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume Analyzer — CareerCompass AI" },
      { name: "description", content: "Upload your resume and get an instant AI-powered score with strengths, weaknesses, and suggestions." },
      { property: "og:title", content: "Resume Analyzer — CareerCompass AI" },
      { property: "og:description", content: "AI resume feedback in seconds." },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(() =>
    typeof window !== "undefined" ? store.resume() : null,
  );
  const [pasted, setPasted] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFile = async (file: File) => {
    if (file.size > 5 * 1024 * 1024) return toast.error("File too large (max 5 MB)");
    setLoading(true);
    try {
      const text = await extractTextFromFile(file);
      const result = analyzeResumeText(text, file.name);
      store.saveResume(result);
      setAnalysis(result);
      toast.success(`Analyzed: ${file.name}`);
    } catch (e) {
      console.error(e);
      toast.error("Could not read that file");
    } finally {
      setLoading(false);
    }
  };

  const analyzePasted = () => {
    if (pasted.trim().length < 100) return toast.error("Paste at least 100 characters of resume text");
    const result = analyzeResumeText(pasted, "pasted-resume.txt");
    store.saveResume(result);
    setAnalysis(result);
    toast.success("Resume analyzed");
  };

  return (
    <Shell hero>
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Resume Analyzer
          </div>
          <h1 className="mt-4 text-4xl font-black sm:text-5xl">
            Score your resume in <span className="text-gradient">seconds</span>
          </h1>
          <p className="mt-3 text-muted-foreground">
            Upload a PDF, DOCX, or TXT — or paste your resume text. Get a score out of 100 with strengths and improvements.
          </p>
        </div>

        {/* Upload */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <label
            className="glass group flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-primary/40 p-10 text-center transition-colors hover:border-primary"
          >
            <input
              type="file"
              accept=".pdf,.docx,.doc,.txt,text/plain,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            />
            <div className="grid h-14 w-14 place-items-center rounded-2xl gradient-primary text-white shadow-glow transition-transform group-hover:scale-110">
              <Upload className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Upload resume</h3>
            <p className="mt-1 text-sm text-muted-foreground">PDF, DOCX, or TXT · up to 5 MB</p>
            <Button className="mt-4 gradient-primary text-white" disabled={loading} type="button" onClick={(e) => e.preventDefault()}>
              {loading ? "Analyzing..." : "Choose file"}
            </Button>
          </label>

          <div className="glass rounded-3xl p-6">
            <h3 className="text-lg font-semibold">Or paste your resume</h3>
            <p className="mt-1 text-sm text-muted-foreground">Best if your PDF text isn't extracted cleanly.</p>
            <Textarea
              value={pasted}
              onChange={(e) => setPasted(e.target.value)}
              rows={9}
              placeholder="Paste your resume text here..."
              className="mt-3"
            />
            <Button onClick={analyzePasted} className="mt-3 w-full gradient-primary text-white">
              Analyze pasted text
            </Button>
          </div>
        </div>

        {/* Results */}
        {analysis && (
          <div className="mt-10 space-y-6">
            <Card className="glass border-transparent">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" /> {analysis.fileName}
                    </CardTitle>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Analyzed {new Date(analysis.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-5xl font-black text-gradient">{analysis.score}<span className="text-lg text-muted-foreground">/100</span></div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Resume score</div>
                  </div>
                </div>
                <Progress value={analysis.score} className="mt-4 h-2" />
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="text-sm font-semibold">Skills detected ({analysis.skills.length})</h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {analysis.skills.length ? analysis.skills.map((s) => <Badge key={s} variant="secondary">{s}</Badge>) : <span className="text-sm text-muted-foreground">None detected</span>}
                  </div>
                </div>
                <Section title="Education" items={analysis.education} />
                <Section title="Experience" items={analysis.experience} />
                <Section title="Projects" items={analysis.projects} />
                <Section title="Certifications" items={analysis.certifications} />
              </CardContent>
            </Card>

            <div className="grid gap-5 md:grid-cols-3">
              <FeedbackCard icon={CheckCircle2} title="Strengths" tint="text-emerald-500" items={analysis.strengths} />
              <FeedbackCard icon={AlertTriangle} title="Weaknesses" tint="text-amber-500" items={analysis.weaknesses} />
              <FeedbackCard icon={Lightbulb} title="Suggestions" tint="text-primary" items={analysis.suggestions} />
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/skill-gap"><Button className="gradient-primary text-white shadow-glow">See skill gap <ArrowRight className="ml-1 h-4 w-4" /></Button></Link>
              <Link to="/dashboard"><Button variant="outline" className="glass">Open dashboard</Button></Link>
            </div>
          </div>
        )}
      </section>
    </Shell>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold">{title}</h4>
      {items.length ? (
        <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
          {items.map((i, idx) => <li key={idx} className="line-clamp-2">• {i}</li>)}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">None detected</p>
      )}
    </div>
  );
}

function FeedbackCard({ icon: Icon, title, tint, items }: { icon: typeof CheckCircle2; title: string; tint: string; items: string[] }) {
  return (
    <Card className="glass border-transparent">
      <CardHeader>
        <CardTitle className={`flex items-center gap-2 text-base ${tint}`}>
          <Icon className="h-5 w-5" /> {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {items.length ? (
          <ul className="space-y-2 text-sm">
            {items.map((s, i) => <li key={i}>• {s}</li>)}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">Nothing to show yet.</p>
        )}
      </CardContent>
    </Card>
  );
}
