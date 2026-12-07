import { motion } from "framer-motion";
import {
  AlertCircle,
  Calculator,
  CheckCircle2,
  Lightbulb,
  Percent,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import {
  BarChart,
  Bar,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from "recharts";
import type { PredictResult } from "@/lib/predict.functions";

export function PredictionResult({ result }: { result: PredictResult }) {
  const approved = result.prediction === "Approved";
  const pct = Math.round(result.approvalProbability * 100);
  const emi = result.calculated?.estimatedEmi;
  const emiRatioPct =
    result.calculated?.emiToIncomeRatio != null
      ? (result.calculated.emiToIncomeRatio * 100).toFixed(1)
      : null;

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-elegant relative overflow-hidden"
      >
        <div
          className="absolute -inset-px rounded-3xl opacity-35 blur-2xl pointer-events-none"
          style={{
            background: approved
              ? "radial-gradient(420px 220px at 20% 0%, rgba(22, 163, 74, 0.28), transparent 60%)"
              : "radial-gradient(420px 220px at 20% 0%, rgba(239, 68, 68, 0.25), transparent 60%)",
          }}
        />
        <div className="relative grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Your Loan Prediction
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  approved
                    ? "bg-[color:var(--color-success)]/15 text-[color:var(--color-success)]"
                    : "bg-destructive/15 text-destructive"
                }`}
              >
                {approved ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" />
                )}
                {approved ? "Approved" : "Needs improvement"}
              </span>
            </div>

            <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              {pct}%{" "}
              <span className="text-muted-foreground text-xl sm:text-2xl font-normal">
                approval probability
              </span>
            </h2>
            <p className="mt-3 text-sm text-muted-foreground max-w-md leading-relaxed">
              Based on your financial profile and the LoanPilot ML model.
              {approved
                ? " Your profile meets the criteria across the strongest approval signals."
                : " A few targeted adjustments could materially improve your approval odds."}
            </p>

            {emi != null && (
              <div className="mt-6 grid grid-cols-2 gap-3 max-w-sm">
                <div className="rounded-2xl border border-border/70 bg-background/60 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Calculator className="h-3.5 w-3.5 text-primary" />
                    Estimated EMI
                  </div>
                  <div className="mt-1 text-lg font-bold text-foreground">
                    {emi.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    <span className="text-xs font-normal text-muted-foreground"> /mo</span>
                  </div>
                </div>
                {emiRatioPct != null && (
                  <div className="rounded-2xl border border-border/70 bg-background/60 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Percent className="h-3.5 w-3.5 text-primary" />
                      EMI-to-Income
                    </div>
                    <div className="mt-1 text-lg font-bold text-foreground">{emiRatioPct}%</div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="relative h-52">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                innerRadius="72%"
                outerRadius="100%"
                data={[
                  {
                    name: "score",
                    value: pct,
                    fill: approved ? "var(--color-success)" : "var(--color-destructive)",
                  },
                ]}
                startAngle={220}
                endAngle={-40}
              >
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar
                  dataKey="value"
                  cornerRadius={20}
                  background={{ fill: "var(--color-muted)" }}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold tracking-tight text-foreground">{pct}%</span>
              <span className="text-xs font-medium text-muted-foreground">
                {approved ? "Approved" : "Needs work"}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Insights + Suggestions */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl border border-border/80 bg-card p-6 shadow-soft"
        >
          <h3 className="text-xs font-bold tracking-wider uppercase text-primary">
            Key Decision Insights
          </h3>
          <ul className="mt-4 space-y-3">
            {result.insights.map((i, k) => (
              <motion.li
                key={k}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + k * 0.07 }}
                className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/60 p-3.5"
              >
                <span
                  className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full ${
                    i.type === "positive"
                      ? "bg-[color:var(--color-success)]/15 text-[color:var(--color-success)]"
                      : i.type === "negative"
                        ? "bg-destructive/15 text-destructive"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {i.type === "positive" ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}
                </span>
                <span className="text-sm leading-relaxed text-foreground">{i.text}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl border border-border/80 bg-card p-6 shadow-soft"
        >
          <h3 className="text-xs font-bold tracking-wider uppercase text-primary">
            {approved ? "Ways to strengthen further" : "Improvement suggestions"}
          </h3>
          <ul className="mt-4 space-y-3">
            {(result.suggestions.length
              ? result.suggestions
              : ["Your profile is well-positioned across all key signals."]
            ).map((s, k) => (
              <li
                key={k}
                className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/60 p-3.5"
              >
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <Lightbulb className="h-4 w-4" />
                </span>
                <span className="text-sm leading-relaxed text-foreground">{s}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Feature contributions chart — only when backend provides SHAP values */}
      {result.shap_values.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="rounded-3xl border border-border/80 bg-card p-6 shadow-soft"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold tracking-wider uppercase text-primary">
              Feature contributions
            </h3>
            <span className="text-xs text-muted-foreground">
              Positive ↑ approval · Negative ↓ approval
            </span>
          </div>
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={result.shap_values
                  .slice()
                  .sort((a, b) => b.value - a.value)
                  .map((s) => ({
                    name: s.feature,
                    value: +(s.value * 100).toFixed(1),
                    raw: s.raw,
                    signed: s.value,
                  }))}
                layout="vertical"
                margin={{ left: 20, right: 20 }}
              >
                <XAxis
                  type="number"
                  tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={130}
                  tick={{ fill: "var(--color-foreground)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "var(--color-muted)" }}
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="value" radius={[6, 6, 6, 6]}>
                  {result.shap_values
                    .slice()
                    .sort((a, b) => b.value - a.value)
                    .map((s, i) => (
                      <Cell
                        key={i}
                        fill={s.value >= 0 ? "var(--color-success)" : "var(--color-destructive)"}
                      />
                    ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}
    </div>
  );
}
