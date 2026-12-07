import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail, ShieldCheck } from "lucide-react";
import { LoanPilotLogo } from "@/components/site/Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/80 bg-card/60 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3 items-start">
          <div>
            <Link to="/" className="inline-flex">
              <LoanPilotLogo size="md" />
            </Link>
            <p className="mt-3 text-sm font-medium text-foreground">
              LoanPilot – Your Smart Path to Instant Loan Approval.
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground max-w-xs leading-relaxed">
              Fast, transparent loan eligibility intelligence powered by explainable machine
              learning.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted-foreground md:justify-center">
            <Link to="/" hash="how-it-works" className="hover:text-primary transition-colors">
              How It Works
            </Link>
            <Link to="/" hash="features" className="hover:text-primary transition-colors">
              Features
            </Link>
            <Link to="/predict" className="hover:text-primary transition-colors">
              Check Eligibility
            </Link>
            <Link to="/" hash="faq" className="hover:text-primary transition-colors">
              FAQ
            </Link>
            <Link to="/privacy" className="hover:text-primary transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-primary transition-colors">
              Terms
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground md:justify-end">
            <a
              href="mailto:deepraj1054@gmail.com"
              aria-label="Email deepraj1054@gmail.com"
              className="hover:text-primary transition-colors inline-flex items-center gap-1.5"
            >
              <Mail className="h-4 w-4" />
              Contact
            </a>
            <a
              href="https://github.com/deepraj-s-parmar/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hover:text-primary transition-colors inline-flex items-center gap-1.5"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/deepraj-singh-parmar-852558247/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="hover:text-primary transition-colors inline-flex items-center gap-1.5"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} LoanPilot. All rights reserved.</span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            Transient in-memory processing — inputs are never stored
          </span>
        </div>
      </div>
    </footer>
  );
}
