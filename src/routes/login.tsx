import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/Shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { store } from "@/lib/storage";
import { toast } from "sonner";
import { Compass, LogIn } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — CareerCompass AI" },
      { name: "description", content: "Log in to CareerCompass AI to access your dashboard, assessments, and resume analysis." },
      { property: "og:title", content: "Log in — CareerCompass AI" },
      { property: "og:description", content: "Welcome back." },
    ],
  }),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return toast.error("Enter email and password");
    const existing = store.user();
    store.saveUser({ name: existing?.name ?? email.split("@")[0], email, loggedIn: true, bio: existing?.bio });
    toast.success("Welcome back!");
    nav({ to: "/dashboard" });
  };

  return (
    <Shell hero>
      <section className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 sm:px-6">
        <Card className="glass w-full border-transparent shadow-glow">
          <CardHeader className="text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl gradient-primary text-white">
              <Compass className="h-6 w-6" />
            </div>
            <CardTitle className="mt-3 text-2xl">Welcome back</CardTitle>
            <p className="text-sm text-muted-foreground">Log in to continue your journey.</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <Button type="submit" className="w-full gradient-primary text-white">
                <LogIn className="mr-2 h-4 w-4" /> Log in
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                No account? <Link to="/signup" className="font-semibold text-primary hover:underline">Sign up</Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </section>
    </Shell>
  );
}
