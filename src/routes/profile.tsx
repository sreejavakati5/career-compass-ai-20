import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Shell } from "@/components/Shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { store } from "@/lib/storage";
import { CAREERS } from "@/lib/appData";
import { toast } from "sonner";
import { LogOut, Save, User, History } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — CareerCompass AI" },
      { name: "description", content: "Your CareerCompass AI profile and assessment history." },
      { property: "og:title", content: "Profile — CareerCompass AI" },
      { property: "og:description", content: "Manage your profile and view your assessment history." },
    ],
  }),
  component: Profile,
});

function Profile() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", bio: "" });
  const [history, setHistory] = useState<ReturnType<typeof store.assessments>>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const u = store.user();
    if (!u?.loggedIn) { nav({ to: "/login" }); return; }
    setForm({ name: u.name, email: u.email, bio: u.bio ?? "" });
    setHistory(store.assessments());
    setReady(true);
  }, [nav]);

  const save = () => {
    store.saveUser({ ...form, loggedIn: true });
    toast.success("Profile saved");
  };
  const logout = () => {
    store.logout();
    toast.success("Signed out");
    nav({ to: "/" });
  };

  if (!ready) return <Shell hero><section className="mx-auto max-w-3xl px-4 py-24" /></Shell>;

  return (
    <Shell hero>
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="glass border-transparent">
            <CardHeader className="text-center">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full gradient-primary text-white text-2xl font-black shadow-glow">
                {form.name ? form.name[0]?.toUpperCase() : <User className="h-8 w-8" />}
              </div>
              <CardTitle className="mt-3">{form.name || "Your name"}</CardTitle>
              <p className="text-sm text-muted-foreground">{form.email}</p>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button onClick={logout} variant="outline" className="w-full glass">
                <LogOut className="mr-2 h-4 w-4" /> Log out
              </Button>
            </CardContent>
          </Card>

          <Card className="glass border-transparent lg:col-span-2">
            <CardHeader><CardTitle>Profile details</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={80} />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={160} />
              </div>
              <div>
                <Label htmlFor="bio">Bio</Label>
                <Textarea id="bio" rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} maxLength={400} />
              </div>
              <Button onClick={save} className="gradient-primary text-white"><Save className="mr-2 h-4 w-4" /> Save changes</Button>
            </CardContent>
          </Card>
        </div>

        <Card className="glass mt-6 border-transparent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><History className="h-5 w-5 text-primary" /> Assessment history</CardTitle>
          </CardHeader>
          <CardContent>
            {history.length ? (
              <ul className="divide-y">
                {history.map((h) => (
                  <li key={h.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <div>
                      <div className="text-sm font-semibold">{CAREERS[h.topCareer].title}</div>
                      <div className="text-xs text-muted-foreground">{new Date(h.createdAt).toLocaleString()}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary">Top score {h.ranking[0].score}/100</Badge>
                      <Link to="/dashboard"><Button variant="outline" size="sm" className="glass">View</Button></Link>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No assessments yet. <Link to="/assessment" className="text-primary underline">Take one now</Link>.</p>
            )}
          </CardContent>
        </Card>
      </section>
    </Shell>
  );
}
