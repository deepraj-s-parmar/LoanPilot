import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Cpu,
  Gauge,
  LineChart,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "LoanPilot – Instant Loan Approval Platform" },
      {
        name: "description",
        content:
          "LoanPilot – Your Smart Path to Instant Loan Approval. Experience smarter, faster and more transparent loan eligibility checking.",
      },
    ],
  }),
});

function Counter({
  to,
  suffix = "",
  decimals = 0,
}: {
  to: number;
  suffix?: string;
  decimals?: number;
}) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const dur = 1400;
        const step = (t: number) => {
          const p = Math.min((t - start) / dur, 1);
          setVal(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function FloatingCard({
  delay = 0,
  className = "",
  children,
}: {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl border border-border/80 bg-card p-5 shadow-soft animate-float ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </motion.div>
  );
}

const howItWorksSteps = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Share Your Financial Profile",
    description:
      "Enter core details like monthly income, loan amount, credit score, and repayment term in under 30 seconds.",
  },
  {
    step: "02",
    icon: Cpu,
    title: "ML Ensemble Scoring",
    description:
      "LoanPilot evaluates 16 financial signals including DTI ratio and credit strength using our trained stacking model.",
  },
  {
    step: "03",
    icon: CheckCircle2,
    title: "Instant Decision & Breakdown",
    description:
      "Receive your approval probability, estimated monthly EMI, key drivers, and tailored improvement suggestions immediately.",
  },
];

const features = [
  {
    icon: Zap,
    title: "Instant Approval Decisions",
    description: "Predictions stream in under half a second with real-time probability scoring.",
  },
  {
    icon: Sparkles,
    title: "Clear, Human Insights",
    description:
      "Rule-based reasoning highlights exactly which factors boosted or weighed down your eligibility.",
  },
  {
    icon: Calculator,
    title: "Built-In EMI Estimator",
    description:
      "Automatically computes estimated monthly EMI and EMI-to-income ratio alongside your result.",
  },
  {
    icon: SlidersHorizontal,
    title: "Precision Optional Fields",
    description:
      "Start with 6 core inputs or expand optional fields like savings, collateral, and co-applicant income.",
  },
  {
    icon: Gauge,
    title: "No Credit Score Impact",
    description:
      "Soft eligibility check only — explore different loan amounts and terms freely without bureau pulls.",
  },
  {
    icon: ShieldCheck,
    title: "Private by Design",
    description:
      "Your financial data is processed transiently in memory and is never persisted to a database.",
  },
];

const trustHighlights = [
  {
    icon: Lock,
    title: "Zero Data Persistence",
    description:
      "Every eligibility check runs strictly in memory during your session. Nothing is stored or sold.",
  },
  {
    icon: ShieldCheck,
    title: "Validated Input Guardrails",
    description:
      "Strict client and server-side validation ensures reliable predictions aligned with model training bounds.",
  },
  {
    icon: LineChart,
    title: "Honest Probability Scoring",
    description:
      "Transparent stacking ensemble output (LR + Random Forest + XGBoost) without hidden black-box tricks.",
  },
];

const faqs = [
  {
    q: "How fast does LoanPilot generate a loan decision?",
    a: "LoanPilot computes your approval probability, estimated EMI, and personalized insights in under a second once you submit the form.",
  },
  {
    q: "Does checking my eligibility affect my credit score?",
    a: "No. LoanPilot runs a self-reported ML eligibility evaluation completely in memory and never triggers a hard credit inquiry.",
  },
  {
    q: "What information do I need to get started?",
    a: "You only need 6 core inputs: monthly income, desired loan amount, credit score, loan term, employment status, and education level. Optional fields like savings, collateral, and existing loans further sharpen your result.",
  },
  {
    q: "How does LoanPilot calculate my approval insights?",
    a: "The approval probability comes from our trained scikit-learn and XGBoost stacking ensemble across 16 engineered features, paired with transparent rule-based insights covering credit score, EMI-to-income ratio, savings buffer, and loan size.",
  },
  {
    q: "Is my financial data stored on LoanPilot servers?",
    a: "No. All applicant inputs are processed transiently in memory solely to generate your prediction and are discarded immediately afterward.",
  },
];

function Landing() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-bg" />
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-1.5 w-1.5 rounded-full bg-primary/35"
              style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%` }}
              animate={{ y: [0, -18, 0], opacity: [0.2, 0.7, 0.2] }}
              transition={{ duration: 6 + (i % 5), repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-20 sm:pt-20 sm:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card/90 px-4 py-1.5 text-xs font-semibold text-primary shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Your Smart Path to Instant Loan Approval
            </div>
            <h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06] text-foreground">
              Get Your Loan <span className="text-gradient">Decision in Minutes.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Experience smarter, faster and more transparent loan eligibility checking with
              LoanPilot.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/predict"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant hover:bg-[var(--primary-hover)] transition-all"
              >
                Check Loan Eligibility
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/"
                hash="how-it-works"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground shadow-sm hover:border-primary/40 hover:bg-accent/50 transition-all"
              >
                How It Works
              </Link>
            </div>
          </motion.div>

          {/* Floating analytics cards */}
          <div className="relative mt-14 sm:mt-20 mx-auto max-w-5xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
              <FloatingCard delay={0}>
                <div className="text-xs font-medium text-muted-foreground">Hold-out Accuracy</div>
                <div className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  <Counter to={95.8} decimals={1} suffix="%" />
                </div>
                <div className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[color:var(--color-success)]">
                  <ShieldCheck className="h-3.5 w-3.5" /> Eval set verified
                </div>
              </FloatingCard>
              <FloatingCard delay={0.15}>
                <div className="text-xs font-medium text-muted-foreground">ROC-AUC (XGBoost)</div>
                <div className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  <Counter to={99.0} decimals={1} suffix="%" />
                </div>
                <div className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary">
                  <Gauge className="h-3.5 w-3.5" /> Model benchmark
                </div>
              </FloatingCard>
              <FloatingCard delay={0.3}>
                <div className="text-xs font-medium text-muted-foreground">Model Features</div>
                <div className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  <Counter to={16} />
                </div>
                <div className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                  <LineChart className="h-3.5 w-3.5 text-primary" /> Financial signals
                </div>
              </FloatingCard>
              <FloatingCard delay={0.45}>
                <div className="text-xs font-medium text-muted-foreground">Prediction Time</div>
                <div className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  <Counter to={0.4} decimals={1} suffix="s" />
                </div>
                <div className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary">
                  <Zap className="h-3.5 w-3.5" /> Instant response
                </div>
              </FloatingCard>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            Simple 3-Step Process
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight">
            How LoanPilot Works
          </h2>
          <p className="mt-3 text-muted-foreground text-base sm:text-lg">
            Go from financial snapshot to clear eligibility insights in three effortless steps.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {howItWorksSteps.map(({ step, icon: Icon, title, description }, i) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              className="relative rounded-3xl border border-border/80 bg-card p-7 shadow-soft hover:border-primary/40 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-xs font-bold tracking-widest text-primary/80 uppercase">
                  Step {step}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">{title}</h3>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            Platform Capabilities
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight">
            Designed for clarity and speed.
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Every LoanPilot prediction comes with clear reasoning and EMI context — no black boxes,
            just transparent financial insight.
          </p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-border/80 bg-card p-7 shadow-soft hover:border-primary/40 hover:-translate-y-1 transition-all"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* INSIGHTS */}
      <section id="insights" className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-border/80 bg-card p-8 sm:p-12 shadow-soft">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                Transparent Intelligence
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">
                Insights that speak human.
              </h2>
              <p className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
                LoanPilot translates complex model signals into clear, actionable guidance — so you
                understand why a profile succeeds and what levers improve approval odds.
              </p>
              <Link
                to="/predict"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-[var(--primary-hover)] transition-colors"
              >
                Try the live eligibility checker
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {[
                {
                  text: "Strong credit score supports approval chances.",
                  positive: true,
                },
                {
                  text: "Estimated EMI-to-income ratio is relatively manageable.",
                  positive: true,
                },
                {
                  text: "Savings provide a stronger financial buffer.",
                  positive: true,
                },
              ].map((s, i) => (
                <motion.div
                  key={s.text}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-2xl border border-border/70 bg-background/70 p-4 flex items-center gap-3.5"
                >
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                  <span className="text-sm font-medium text-foreground">{s.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST & SECURITY + STATS */}
      <section id="security" className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            Trust & Security
          </span>
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight">
            Built for confidence and privacy.
          </h2>
          <p className="mt-3 text-muted-foreground text-base sm:text-lg">
            Your personal financial numbers stay yours — evaluated accurately without persistent
            tracking.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {trustHighlights.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-3xl border border-border/80 bg-card p-7 shadow-soft"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-primary/20 bg-gradient-to-br from-card via-card to-accent/50 p-8 sm:p-10 shadow-soft grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { v: 16, s: "", l: "Model features" },
            { v: 95.8, s: "%", d: 1, l: "Hold-out accuracy" },
            { v: 0.4, s: "s", d: 1, l: "Typical response" },
            { v: 4, s: "", l: "Models compared" },
          ].map((m) => (
            <div key={m.l}>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-primary">
                <Counter to={m.v} suffix={m.s} decimals={m.d ?? 0} />
              </div>
              <div className="mt-1 text-sm font-medium text-muted-foreground">{m.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-6 py-20">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            Frequently Asked Questions
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight">
            Everything you need to know
          </h2>
        </div>

        <div className="mt-10 rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-soft">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((item, idx) => (
              <AccordionItem key={item.q} value={`faq-${idx}`} className="border-border/70">
                <AccordionTrigger className="text-base font-semibold text-foreground hover:no-underline hover:text-primary">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-primary/25 bg-card p-10 sm:p-14 text-center relative overflow-hidden shadow-elegant">
          <div className="absolute inset-0 hero-bg opacity-80" />
          <div className="relative">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
              Ready in 30 seconds.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
              LoanPilot – Your Smart Path to Instant Loan Approval.
            </p>
            <Link
              to="/predict"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant hover:bg-[var(--primary-hover)] transition-all"
            >
              Check Loan Eligibility <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
