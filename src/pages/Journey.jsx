import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, PartyPopper, Wallet as WalletIcon, Eye } from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import ProgressIndicator from "../components/ui/ProgressIndicator";
import AnimatedNumber from "../components/ui/AnimatedNumber";
import SuccessOverlay from "../components/ui/SuccessOverlay";
import PaymentSheet from "../components/ui/PaymentSheet";
import TransactionHistorySheet from "../components/ui/TransactionHistorySheet";
import { useToast } from "../components/ui/ToastProvider";
import { cardJourneySteps } from "../lib/mockData";

function formatSAR(amount) {
  const sign = amount < 0 ? "-" : "";
  return `${sign}SAR ${Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function stepAmountLabel(step, balance) {
  if (step.type !== "debit" && step.type !== "refund") return null;
  const value = step.type === "refund" ? balance : step.amount;
  const sign = step.type === "debit" ? "-" : "+";
  return `${sign}${formatSAR(value)}`;
}

function formatDelta(delta) {
  if (!delta) return null;
  return `${delta > 0 ? "+" : ""}${formatSAR(delta)}`;
}

const ACTION_LABEL = {
  issue: "Confirm",
  credit: "Add Funds",
  debit: "Pay Now",
  refund: "Request Refund",
  view: "View History",
};

/**
 * Pilgrim Journey — walks through the full Nusuk Card lifecycle: receive
 * the card, add funds, pay for transport/meals/hotel, review the full
 * history, then refund what's left. Every money-moving step opens the
 * same PaymentSheet used on Home, so the experience is consistent
 * end to end. Everything is mocked local state — no backend.
 *
 * Design intent: the Journey Rail above already shows every step's name
 * and order, so the list below doesn't repeat that. Only the *current*
 * step gets full detail and a call to action; everything already done
 * collapses into a compact, receipt-style list.
 */
function Journey() {
  const notify = useToast();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [balance, setBalance] = useState(0);
  const [lastDelta, setLastDelta] = useState(null); // { stepId, amount }
  const [history, setHistory] = useState({}); // stepId -> actual delta applied
  const [transactions, setTransactions] = useState([]);
  const [issueLoading, setIssueLoading] = useState(false);
  const [issueSuccess, setIssueSuccess] = useState(null);
  const [paymentSheetStep, setPaymentSheetStep] = useState(null);
  const [historyOpen, setHistoryOpen] = useState(false);

  const isComplete = currentIndex >= cardJourneySteps.length;
  const currentStep = isComplete ? null : cardJourneySteps[currentIndex];
  const completedSteps = cardJourneySteps.slice(0, currentIndex);

  const railSteps = cardJourneySteps.map((step, index) => ({
    id: step.id,
    label: step.label,
    status:
      index < currentIndex
        ? "complete"
        : index === currentIndex
        ? "current"
        : "upcoming",
  }));

  function recordCompletion(step, delta) {
    setBalance((b) => Math.max(0, +(b + delta).toFixed(2)));
    setLastDelta({ stepId: step.id, amount: delta });
    setHistory((h) => ({ ...h, [step.id]: delta }));
    setCurrentIndex((i) => i + 1);
  }

  function addTransaction(step, delta, method) {
    setTransactions((prev) => [
      {
        id: `${step.id}-${Date.now()}`,
        merchant: step.merchant ?? step.label,
        category: step.label,
        icon: step.icon,
        amount: delta,
        time: "Just now",
        status: "Completed",
        method: method ?? "Nusuk Card",
      },
      ...prev,
    ]);
  }

  function handleAction() {
    if (!currentStep) return;

    if (currentStep.type === "issue") {
      if (issueLoading) return;
      setIssueLoading(true);
      window.setTimeout(() => {
        setIssueLoading(false);
        recordCompletion(currentStep, 0);
        addTransaction(currentStep, 0, "—");
        setIssueSuccess({
          title: "Card received",
          subtitle: "Your Nusuk Card is now active and ready to use.",
          amount: null,
        });
        notify("Nusuk Card activated", { type: "success" });
      }, 800);
      return;
    }

    if (currentStep.type === "view") {
      setHistoryOpen(true);
      return;
    }

    // credit, debit, refund all open the same PaymentSheet
    setPaymentSheetStep(currentStep);
  }

  function handlePaymentComplete({ delta, method }) {
    const step = paymentSheetStep;
    if (!step) return;
    recordCompletion(step, delta);
    addTransaction(step, delta, method);
    notify(
      step.type === "credit"
        ? "Balance topped up"
        : step.type === "refund"
        ? "Refund issued"
        : `${step.label} confirmed`,
      { type: "success" }
    );
  }

  function closeHistoryAndAdvance() {
    setHistoryOpen(false);
    if (currentStep?.type === "view") {
      recordCompletion(currentStep, 0);
    }
  }

  return (
    <PageContainer
      title="Pilgrim Journey"
      subtitle="Follow your Nusuk Card from arrival to refund."
      action={
        transactions.length > 0 && (
          <Button variant="outline" size="sm" icon={Eye} onClick={() => setHistoryOpen(true)}>
            History
          </Button>
        )
      }
    >
      {/* Balance — always visible at the top */}
      <Card padding="lg" variant="ink" className="mb-6 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-12 -right-8 size-44 rounded-full opacity-[0.14] blur-2xl"
          style={{ background: "radial-gradient(circle, #B08D57 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="relative flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <WalletIcon className="size-4 text-bronze-light" strokeWidth={2} />
              <p className="font-mono text-[11px] uppercase tracking-wider text-paper/50">
                Current Balance
              </p>
            </div>
            <AnimatedNumber
              value={balance}
              format={(v) => formatSAR(v)}
              className="font-display font-extrabold text-3xl lg:text-4xl tracking-tight text-paper"
            />
          </div>

          <AnimatePresence>
            {lastDelta && (
              <motion.span
                key={lastDelta.stepId}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={[
                  "font-mono text-sm font-medium px-3 py-1.5 rounded-full",
                  lastDelta.amount >= 0
                    ? "bg-emerald-light/20 text-emerald-light"
                    : "bg-bronze-light/20 text-bronze-light",
                ].join(" ")}
              >
                {lastDelta.amount >= 0 ? "+" : ""}
                {formatSAR(lastDelta.amount)}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </Card>

      {/* Journey Rail — the map: every step, its order, where you are */}
      <Card padding="md" className="sm:p-8 mb-6">
        <ProgressIndicator steps={railSteps} />
      </Card>

      {/* Completion banner */}
      <AnimatePresence>
        {isComplete && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mb-6 overflow-hidden"
          >
            <Card padding="lg" className="border-emerald bg-emerald-soft flex items-center gap-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                className="size-11 rounded-full bg-emerald flex items-center justify-center shrink-0"
              >
                <PartyPopper className="size-5 text-white" strokeWidth={2.2} />
              </motion.div>
              <div>
                <h3 className="font-display font-semibold text-base text-ink">
                  Hajj Mabroor — your journey is complete
                </h3>
                <p className="text-sm text-slate mt-0.5">
                  Every step is confirmed and your remaining balance has been
                  refunded.
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* The one action available right now */}
      {currentStep && (
        <div className="mb-8">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate mb-3">
            Next step
          </p>
          <CurrentStepCard
            step={currentStep}
            balance={balance}
            loading={issueLoading}
            onAction={handleAction}
          />
        </div>
      )}

      {/* A compact record of what's already been confirmed */}
      {completedSteps.length > 0 && (
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate mb-3">
            Completed
          </p>
          <Card padding="none" className="divide-y divide-stone-dark overflow-hidden">
            <AnimatePresence initial={false}>
              {completedSteps.map((step) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <CompletedStepRow step={step} delta={history[step.id]} />
                </motion.div>
              ))}
            </AnimatePresence>
          </Card>
        </div>
      )}

      <SuccessOverlay
        open={!!issueSuccess}
        onClose={() => setIssueSuccess(null)}
        title={issueSuccess?.title}
        subtitle={issueSuccess?.subtitle}
        amount={issueSuccess?.amount}
      />

      <AnimatePresence>
        {paymentSheetStep && (
          <PaymentSheet
            open={!!paymentSheetStep}
            mode={paymentSheetStep.type === "credit" ? "addFunds" : "payment"}
            merchant={paymentSheetStep.merchant}
            fixedAmount={paymentSheetStep.amount ?? 0}
            isRefund={paymentSheetStep.type === "refund"}
            currentBalance={balance}
            onClose={() => setPaymentSheetStep(null)}
            onComplete={handlePaymentComplete}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {historyOpen && (
          <TransactionHistorySheet
            open={historyOpen}
            transactions={transactions}
            onClose={closeHistoryAndAdvance}
          />
        )}
      </AnimatePresence>
    </PageContainer>
  );
}

function CurrentStepCard({ step, balance, loading, onAction }) {
  const Icon = step.icon;
  const amountLabel = stepAmountLabel(step, balance);
  const actionLabel = ACTION_LABEL[step.type] ?? "Confirm";
  const ActionIcon = step.type === "view" ? Eye : Check;

  return (
    <Card padding="lg" className="border-bronze/30 shadow-card">
      <div className="flex items-start gap-4">
        <div className="relative size-11 shrink-0 flex items-center justify-center">
          {!loading && (
            <span className="absolute inline-flex h-full w-full rounded-full bg-bronze/25 animate-ping" />
          )}
          <div className="relative size-11 rounded-full bg-bronze flex items-center justify-center">
            {loading ? (
              <motion.div
                className="size-4 rounded-full border-2 border-white/40 border-t-white"
                animate={{ rotate: 360 }}
                transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
              />
            ) : (
              <Icon className="size-5 text-white" strokeWidth={2.2} />
            )}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display font-semibold text-base text-ink">{step.label}</h3>
            {amountLabel && (
              <span
                className={[
                  "hidden sm:inline font-mono text-sm font-medium shrink-0",
                  step.type === "debit" ? "text-ink" : "text-emerald",
                ].join(" ")}
              >
                {amountLabel}
              </span>
            )}
          </div>
          <p className="text-sm text-slate mt-0.5">
            {loading ? "Activating your card…" : step.description}
          </p>
        </div>

        {/* Desktop/tablet: compact inline action */}
        <div className="hidden sm:block shrink-0">
          <Button
            variant="bronze"
            size="sm"
            icon={ActionIcon}
            iconPosition="left"
            loading={loading}
            onClick={onAction}
          >
            {actionLabel}
          </Button>
        </div>
      </div>

      {/* Mobile: amount + a full-width, thumb-friendly primary action */}
      {amountLabel && (
        <div className="sm:hidden mt-5">
          <span
            className={[
              "font-mono text-base font-semibold",
              step.type === "debit" ? "text-ink" : "text-emerald",
            ].join(" ")}
          >
            {amountLabel}
          </span>
        </div>
      )}
      <div className={`sm:hidden ${amountLabel ? "mt-3" : "mt-5"}`}>
        <Button
          variant="bronze"
          size="md"
          icon={ActionIcon}
          iconPosition="left"
          loading={loading}
          onClick={onAction}
          fullWidth
        >
          {actionLabel}
        </Button>
      </div>
    </Card>
  );
}

function CompletedStepRow({ step, delta }) {
  const Icon = step.icon;
  const amountLabel = formatDelta(delta);

  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <div className="size-8 rounded-full bg-emerald flex items-center justify-center shrink-0">
        <Check className="size-4 text-white" strokeWidth={3} />
      </div>
      <div className="flex-1 min-w-0 flex items-center gap-2">
        <Icon className="size-4 text-slate-light shrink-0" strokeWidth={2} />
        <p className="text-sm font-medium text-ink truncate">{step.label}</p>
      </div>
      {amountLabel && (
        <span
          className={[
            "font-mono text-sm font-medium shrink-0",
            delta < 0 ? "text-slate" : "text-emerald",
          ].join(" ")}
        >
          {amountLabel}
        </span>
      )}
    </div>
  );
}

export default Journey;
