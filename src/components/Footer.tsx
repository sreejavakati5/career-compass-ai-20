import { Link } from "@tanstack/react-router";
import { Compass, Github, Linkedin, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t bg-muted/30">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg gradient-primary text-white">
              <Compass className="h-4 w-4" />
            </span>
            <span className="text-gradient">CareerCompass AI</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Smart career guidance and resume analysis powered by AI. Discover the path that fits you.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Product</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/assessment" className="hover:text-foreground">Career Assessment</Link></li>
            <li><Link to="/resume" className="hover:text-foreground">Resume Analyzer</Link></li>
            <li><Link to="/skill-gap" className="hover:text-foreground">Skill Gap Analysis</Link></li>
            <li><Link to="/dashboard" className="hover:text-foreground">Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Company</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
            <li><Link to="/profile" className="hover:text-foreground">Profile</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Connect</h4>
          <div className="mt-3 flex gap-3 text-muted-foreground">
            <a href="#" aria-label="Twitter" className="hover:text-foreground"><Twitter className="h-5 w-5" /></a>
            <a href="#" aria-label="GitHub" className="hover:text-foreground"><Github className="h-5 w-5" /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-foreground"><Linkedin className="h-5 w-5" /></a>
            <a href="mailto:hello@careercompass.ai" aria-label="Email" className="hover:text-foreground"><Mail className="h-5 w-5" /></a>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">© {new Date().getFullYear()} CareerCompass AI</p>
        </div>
      </div>
    </footer>
  );
}
