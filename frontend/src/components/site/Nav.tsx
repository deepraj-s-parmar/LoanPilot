import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { LoanPilotLogo } from "@/components/site/Logo";

const navLinks = [
  { label: "How It Works", to: "/" as const, hash: "how-it-works" },
  { label: "Features", to: "/" as const, hash: "features" },
  { label: "Security", to: "/" as const, hash: "security" },
  { label: "FAQ", to: "/" as const, hash: "faq" },
];

export function Nav() {
  const { theme, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div className="mx-auto max-w-6xl px-4 mt-3">
        <div className="glass rounded-2xl px-4 py-2.5 shadow-soft">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" onClick={() => setMobileOpen(false)} className="shrink-0">
              <LoanPilotLogo size="md" />
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
              {navLinks.map((item) => (
                <Link
                  key={item.hash}
                  to={item.to}
                  hash={item.hash}
                  className="hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/predict" className="hover:text-primary transition-colors">
                Eligibility Check
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Toggle theme"
                onClick={toggle}
                className="h-9 w-9 grid place-items-center rounded-full hover:bg-accent text-foreground transition-colors cursor-pointer"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <Link
                to="/predict"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-[var(--primary-hover)] transition-colors"
              >
                Check Loan Eligibility
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                onClick={() => setMobileOpen((o) => !o)}
                className="md:hidden h-9 w-9 grid place-items-center rounded-full hover:bg-accent text-foreground transition-colors cursor-pointer"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="md:hidden overflow-hidden"
              >
                <div className="pt-3 pb-2 mt-2 border-t border-border/60 flex flex-col gap-1">
                  {navLinks.map((item) => (
                    <Link
                      key={item.hash}
                      to={item.to}
                      hash={item.hash}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    to="/predict"
                    onClick={() => setMobileOpen(false)}
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-[var(--primary-hover)] transition-colors"
                  >
                    Check Loan Eligibility
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}
