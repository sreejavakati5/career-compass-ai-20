import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shell } from "@/components/Shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES, QUESTIONS, scoreAnswers } from "@/lib/appData";
import { store } from "@/lib/storage";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/assessment")({
  head: () => ({
    meta: [
      { title: "Career Assessment — CareerCompass AI" },
      { name: "description", content: "A 5-part AI-powered career assessment covering aptitude, personality, technical skills, interests, and soft skills." },
      { property: "og:title", content: "Career Assessment — CareerCompass AI" },
      { property: "og:description", content: "Take a 50-question assessment and get matched to careers." },
    ],
  }),
  component: Assessment,
});

function Assessment() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0); // 0..4 categories
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const category = CATEGORIES[step];
  const questions = useMemo(() => QUESTIONS.filter((q) => q.category === category), [category]);

  const totalAnswered = Object.keys(answers).length;
  const progress = Math.round((totalAnswered / QUESTIONS.length) * 100);

  const currentAllAnswered = questions.every((q) => answers[q.id] != null);

  const next = () => {
    if (!currentAllAnswered) {
      toast.error("Please answer all questions in this section.");
      return;
    }
    if (step < CATEGORIES.length - 1) setStep(step + 1);
  };
  const prev = () => step > 0 && setStep(step - 1);

  const submit = () => {
    if (Object.keys(answers).length < QUESTIONS.length) {
      toast.error("Please answer all questions before submitting.");
      return;
    }
    const ranking = scoreAnswers(answers);
    const rec = {
      id: crypto.randomUUID(),
      createdAt: Date.now(),
      answers,
      ranking,
      topCareer: ranking[0].key,
    };
    store.saveAssessment(rec);
    store.saveTargetCareer(ranking[0].key);
    toast.success("Assessment complete!");
    navigate({ to: "/recommendation" });
  };

  return (
    <Shell hero>
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Step {step + 1} of {CATEGORIES.length}
          </div>
          <h1 className="mt-4 text-3xl font-black sm:text-4xl">Career Assessment</h1>
          <p className="mt-2 text-muted-foreground">Answer honestly — there are no right answers.</p>
        </div>

        {/* Progress */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold">{category}</span>
            <span className="text-muted-foreground">{totalAnswered}/{QUESTIONS.length} answered · {progress}%</span>
          </div>
          <Progress value={progress} className="mt-3 h-2" />
          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((c, i) => {
              const done = QUESTIONS.filter((q) => q.category === c).every((q) => answers[q.id] != null);
              const active = i === step;
              return (
                <button
                  key={c}
                  onClick={() => setStep(i)}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs transition-colors ${
                    active ? "gradient-primary text-white" : done ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {done && <CheckCircle2 className="h-3 w-3" />} {c}
                </button>
              );
            })}
          </div>
        </div>

        {/* Questions */}
        <div className="mt-8 space-y-5">
          {questions.map((q, idx) => (
            <Card key={q.id} className="glass border-transparent">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="text-base leading-snug">
                    <span className="mr-2 text-muted-foreground">Q{idx + 1}.</span>
                    {q.text}
                  </CardTitle>
                  <Badge variant="secondary" className="shrink-0">{q.category}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={answers[q.id]?.toString() ?? ""}
                  onValueChange={(v) => setAnswers((a) => ({ ...a, [q.id]: Number(v) }))}
                  className="grid gap-2 sm:grid-cols-2"
                >
                  {q.options.map((o, i) => (
                    <Label
                      key={i}
                      htmlFor={`${q.id}-${i}`}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition-colors ${
                        answers[q.id] === i ? "border-primary bg-primary/10" : "hover:bg-accent"
                      }`}
                    >
                      <RadioGroupItem id={`${q.id}-${i}`} value={i.toString()} />
                      <span>{o.label}</span>
                    </Label>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-between gap-3">
          <Button variant="outline" onClick={prev} disabled={step === 0} className="glass">
            <ArrowLeft className="mr-1 h-4 w-4" /> Previous
          </Button>
          {step < CATEGORIES.length - 1 ? (
            <Button onClick={next} className="gradient-primary text-white shadow-glow">
              Next <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={submit} className="gradient-primary text-white shadow-glow">
              Submit assessment <CheckCircle2 className="ml-1 h-4 w-4" />
            </Button>
          )}
        </div>
      </section>
    </Shell>
  );
}
