import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

/**
 * Journey Rail — a horizontal stepped progress indicator that reads like
 * a route line: stations in order, with the traveled portion filled in.
 * Contained horizontal scroll only (the page itself never scrolls
 * sideways) — and the current step auto-scrolls into view on mount so
 * it's never hidden off-screen on a narrow phone.
 *
 * steps: [{ id, label, status: "complete" | "current" | "upcoming" }]
 */
function ProgressIndicator({ steps = [], className = "" }) {
  const scrollRef = useRef(null);
  const activeRef = useRef(null);

  const completedCount = steps.filter((s) => s.status === "complete").length;
  const currentIndex = steps.findIndex((s) => s.status === "current");
  const activeCount =
    currentIndex >= 0 ? currentIndex + 0.5 : completedCount;
  const fillPercent =
    steps.length > 1 ? (activeCount / (steps.length - 1)) * 100 : 0;

  useEffect(() => {
    activeRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [currentIndex]);

  return (
    <div className={`w-full ${className}`}>
      <div ref={scrollRef} className="relative overflow-x-auto scrollbar-none">
        <div
          className="relative flex items-start"
          style={{ minWidth: steps.length * 76 }}
        >
          {/* Track */}
          <div className="absolute top-4 left-0 right-0 h-[2px] bg-stone-dark" />
          {/* Filled track */}
          <motion.div
            className="absolute top-4 left-0 h-[2px] bg-bronze"
            initial={{ width: 0 }}
            animate={{ width: `${fillPercent}%` }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />

          {steps.map((step) => (
            <div
              key={step.id}
              ref={step.status === "current" ? activeRef : null}
              className="relative z-10 flex flex-col items-center flex-1"
            >
              <StepDot status={step.status} />
              <span
                className={[
                  "mt-2 text-[11px] font-medium text-center leading-tight px-1",
                  step.status === "current"
                    ? "text-ink font-semibold"
                    : step.status === "complete"
                    ? "text-slate"
                    : "text-slate-light",
                ].join(" ")}
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepDot({ status }) {
  if (status === "complete") {
    return (
      <div className="size-8 rounded-full bg-emerald flex items-center justify-center shadow-soft">
        <Check className="size-4 text-white" strokeWidth={3} />
      </div>
    );
  }

  if (status === "current") {
    return (
      <span className="relative flex items-center justify-center size-8">
        <span className="absolute inline-flex h-full w-full rounded-full bg-bronze/30 animate-ping" />
        <span className="relative size-8 rounded-full bg-bronze border-4 border-paper shadow-lifted flex items-center justify-center">
          <span className="size-2 rounded-full bg-white" />
        </span>
      </span>
    );
  }

  return (
    <div className="size-8 rounded-full bg-paper border-2 border-stone-dark" />
  );
}

export default ProgressIndicator;
