import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/Shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { store } from "@/lib/storage";
import { toast } from "sonner";
import { Compass, UserPlus } from "lucide-react";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up — CareerCompass AI" },
      { name: "description", content: "Create your CareerCompass AI account and start your personalized career journey." },
      { property: "og:title", content: "Sign up — CareerCompass AI" },
      { property: "og:description", content: "Create your account." },
    ],
  }),
  component: Signup,
});

function Signup() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || form.password.length < 6)
      return toast.error("Fill all fields (password ≥ 6 chars)");
    store.saveUser({ name: form.name, email: form.email, loggedIn: true });
    toast.success("Account created!");
    nav({ to: "/assessment" });
  };

  return (
    <Shell hero>
      <section className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 sm:px-6">
        <Card className="glass w-full border-transparent shadow-glow">
          <CardHeader className="text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl gradient-primary text-white">
              <Compass className="h-6 w-6" />
            </div>
            <CardTitle className="mt-3 text-2xl">Create your account</CardTitle>
            <p className="text-sm text-muted-foreground">Start your career journey in minutes.</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-4">
              <div>
                <Label htmlFor="name">Full name</Label>
                <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required maxLength={80} />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} />
              </div>
              <Button type="submit" className="w-full gradient-primary text-white">
                <UserPlus className="mr-2 h-4 w-4" /> Create account
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Already have one? <Link to="/login" className="font-semibold text-primary hover:underline">Log in</Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </section>
    </Shell>
  );
}
