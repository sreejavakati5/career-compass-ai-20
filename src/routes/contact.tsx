import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/Shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Github, Linkedin, Twitter, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — CareerCompass AI" },
      { name: "description", content: "Get in touch with the CareerCompass AI team." },
      { property: "og:title", content: "Contact — CareerCompass AI" },
      { property: "og:description", content: "Questions, feedback, partnerships — we'd love to hear from you." },
    ],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  message: z.string().trim().min(10).max(1000),
});

function Contact() {
  const [state, setState] = useState({ name: "", email: "", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(state);
    if (!parsed.success) return toast.error(parsed.error.issues[0]?.message ?? "Invalid input");
    toast.success("Thanks! We'll be in touch shortly.");
    setState({ name: "", email: "", message: "" });
  };

  return (
    <Shell hero>
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Contact us
          </div>
          <h1 className="mt-4 text-4xl font-black sm:text-5xl">
            Let's <span className="text-gradient">talk</span>
          </h1>
          <p className="mt-3 text-muted-foreground">Questions, feedback, partnerships — we read every message.</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <Card className="glass border-transparent">
            <CardHeader><CardTitle>Reach us</CardTitle></CardHeader>
            <CardContent className="space-y-4 text-sm">
              <Info icon={Mail} label="Email" value="hello@careercompass.ai" />
              <Info icon={Phone} label="Phone" value="+1 (555) 010-2024" />
              <Info icon={MapPin} label="HQ" value="Remote · Worldwide" />
              <div className="flex gap-2 pt-2">
                <a href="#" className="glass grid h-9 w-9 place-items-center rounded-lg hover:text-primary"><Twitter className="h-4 w-4" /></a>
                <a href="#" className="glass grid h-9 w-9 place-items-center rounded-lg hover:text-primary"><Github className="h-4 w-4" /></a>
                <a href="#" className="glass grid h-9 w-9 place-items-center rounded-lg hover:text-primary"><Linkedin className="h-4 w-4" /></a>
              </div>
            </CardContent>
          </Card>

          <Card className="glass border-transparent lg:col-span-2">
            <CardHeader><CardTitle>Send us a message</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={submit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" value={state.name} onChange={(e) => setState({ ...state, name: e.target.value })} required maxLength={80} />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={state.email} onChange={(e) => setState({ ...state, email: e.target.value })} required maxLength={160} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" rows={6} value={state.message} onChange={(e) => setState({ ...state, message: e.target.value })} required maxLength={1000} />
                </div>
                <Button type="submit" className="gradient-primary text-white shadow-glow">
                  <Send className="mr-1 h-4 w-4" /> Send message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </Shell>
  );
}

function Info({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg gradient-primary text-white"><Icon className="h-4 w-4" /></span>
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="font-medium">{value}</div>
      </div>
    </div>
  );
}
