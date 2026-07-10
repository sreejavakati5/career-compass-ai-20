import { Link } from "@tanstack/react-router";
import { Compass, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/lib/theme";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/assessment", label: "Assessment" },
  { to: "/resume", label: "Resume" },
  { to: "/skill-gap", label: "Skill Gap" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass border-b">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl gradient-primary text-white shadow-glow">
            <Compass className="h-5 w-5" />
          </span>
          <span className="text-gradient text-lg tracking-tight">CareerCompass AI</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              activeProps={{ className: "text-foreground bg-accent" }}
              inactiveProps={{ className: "text-muted-foreground hover:text-foreground hover:bg-accent/60" }}
              className="rounded-lg px-3 py-2 text-sm font-medium transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={toggle}>
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Link to="/login" className="hidden sm:inline-flex">
            <Button variant="ghost" size="sm">Log in</Button>
          </Link>
          <Link to="/signup" className="hidden sm:inline-flex">
            <Button size="sm" className="gradient-primary text-white shadow-glow hover:opacity-95">Sign up</Button>
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col p-3">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: n.to === "/" }}
                activeProps={{ className: "bg-accent text-foreground" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="rounded-lg px-3 py-2 text-sm font-medium"
              >
                {n.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 border-t pt-2">
              <Link to="/login" className="flex-1"><Button variant="outline" className="w-full">Log in</Button></Link>
              <Link to="/signup" className="flex-1"><Button className="w-full gradient-primary text-white">Sign up</Button></Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
