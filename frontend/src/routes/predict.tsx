import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { PredictionForm } from "@/components/predict/PredictionForm";
import { PredictionResult } from "@/components/predict/PredictionResult";
import { AiProcessing } from "@/components/predict/AiProcessing";
import {
  predictLoan,
  toUserFacingError,
  type PredictInput,
  type PredictResult,
} from "@/lib/predict.functions";

export const Route = createFileRoute("/predict")({
  component: PredictPage,
  head: () => ({
    meta: [
      { title: "Check Loan Eligibility — LoanPilot" },
      {
        name: "description",
        content:
          "Let's Check Your Loan Eligibility — get instant approval probability, EMI estimate, and clear insights with LoanPilot.",
      },
    ],
  }),
});

function PredictPage() {
  const [phase, setPhase] = useState<"form" | "processing" | "result">("form");
  const [result, setResult] = useState<PredictResult | null>(null);

  const onSubmit = async (data: PredictInput) => {
    setPhase("processing");

    try {
      const res = await predictLoan(data);
      setResult(res);
      setPhase("result");
      toast.success(
        res.prediction === "Approved" ? "Approved with high confidence" : "Profile analyzed",
      );
    } catch (e) {
      toast.error(toUserFacingError(e));
      setPhase("form");
    }
  };

  return (
    <section className="relative">
      <div className="absolute inset-0 hero-bg opacity-75 pointer-events-none" />
      <div className="relative mx-auto max-w-5xl px-6 py-10 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center rounded-full bg-accent px-3.5 py-1 text-xs font-semibold text-accent-foreground">
            LoanPilot Instant Evaluation
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-foreground">
            {phase === "result" ? (
              <>
                Your Loan <span className="text-gradient">Prediction</span>
              </>
            ) : (
              <>
                Let&apos;s Check Your <span className="text-gradient">Loan Eligibility</span>
              </>
            )}
          </h1>
          <p className="mt-3 text-muted-foreground">
            {phase === "result"
              ? "Review your instant approval probability, estimated EMI, and key financial drivers."
              : "Enter your financial details below. Optional fields are available to sharpen accuracy."}
          </p>
        </motion.div>

        <div className="mt-10">
          <AnimatePresence mode="wait">
            {phase === "form" && (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <PredictionForm onSubmit={onSubmit} />
              </motion.div>
            )}
            {phase === "processing" && (
              <motion.div
                key="proc"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <AiProcessing />
              </motion.div>
            )}
            {phase === "result" && result && (
              <motion.div
                key="res"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <PredictionResult result={result} />
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setPhase("form");
                      setResult(null);
                    }}
                    className="inline-flex items-center rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-sm hover:border-primary/40 hover:bg-accent/60 transition cursor-pointer"
                  >
                    Check another profile
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
