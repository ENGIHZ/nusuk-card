import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronLeft, X } from "lucide-react";
import Button from "./Button";
import AnimatedNumber from "./AnimatedNumber";
import { paymentMethods } from "../../lib/mockData";

const PRESETS = [100, 250, 500, 1000];

function formatSAR(amount) {
  const sign = amount < 0 ? "-" : "";
  return `${sign}SAR ${Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * PaymentSheet — the one realistic payment flow used everywhere money
 * moves in this prototype.
 *
 * mode="addFunds": method -> amount -> review -> processing -> success
 * mode="payment":  review -> processing -> success (fixed amount, always
 *                  paid from the Nusuk Card balance — transport, meals,
 *                  hotel, refund, and card activation all use this)
 *
 * Mocked end to end — "processing" is a timed delay, nothing here calls
 * a real network. onComplete fires the instant "success" appears, so the
 * caller can update its balance and transaction history immediately.
 */
function PaymentSheet({
  open,
  mode,
  merchant,
  fixedAmount = 0,
  isRefund = false,
  currentBalance = 0,
  onClose,
  onComplete,
}) {
  const isAddFunds = mode === "addFunds";
  const startingAmount = isAddFunds ? null : isRefund ? currentBalance : fixedAmount;

  const [stage, setStage] = useState(isAddFunds ? "method" : "review");
  const [methodId, setMethodId] = useState(null);
  const [amount, setAmount] = useState(startingAmount);
  const [customAmount, setCustomAmount] = useState("");
  const [result, setResult] = useState(null); // frozen at confirm time

  useEffect(() => {
    if (!open) return;
    setStage(isAddFunds ? "method" : "review");
    setMethodId(null);
    setAmount(startingAmount);
    setCustomAmount("");
    setResult(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  const method = paymentMethods.find((m) => m.id === methodId);
  const methodLabel = isAddFunds ? method?.label ?? "" : "Nusuk Card";
  const previewDelta = isAddFunds ? amount ?? 0 : -(amount ?? 0);
  const previewNewBalance = Math.max(0, +((currentBalance ?? 0) + previewDelta).toFixed(2));
  const hasAmount = (amount ?? 0) > 0;

  function handlePickMethod(id) {
    setMethodId(id);
    setStage("amount");
  }

  function handlePickPreset(v) {
    setAmount(v);
    setCustomAmount("");
  }

  function handleCustomChange(e) {
    const digits = e.target.value.replace(/[^0-9]/g, "").slice(0, 6);
    setCustomAmount(digits);
    setAmount(digits ? parseInt(digits, 10) : null);
  }

  function handleConfirm() {
    // Freeze everything now — currentBalance will change once the parent
    // applies this via onComplete, and we don't want the success screen
    // silently recalculating (and double-counting) on that re-render.
    const frozen = {
      amount: amount ?? 0,
      method: methodLabel,
      delta: previewDelta,
      newBalance: previewNewBalance,
    };
    setResult(frozen);
    setStage("processing");
    window.setTimeout(() => {
      setStage("success");
      onComplete?.({
        ...frozen,
        merchant: isAddFunds ? "Balance Top Up" : merchant,
      });
    }, 1300);
  }

  const canLeaveAmount = (amount ?? 0) > 0;
  const title = isAddFunds
    ? { method: "Add Funds", amount: "Add Funds", review: "Review Payment" }[stage]
    : isRefund
    ? "Confirm Refund"
    : "Confirm Payment";

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-ink/50 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={stage === "processing" ? undefined : onClose}
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-sm bg-white rounded-t-2xl sm:rounded-2xl shadow-lifted overflow-hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {/* Step 1 (Add Funds only): choose payment method */}
          {stage === "method" && (
            <Stage key="method">
              <SheetHeader title="Add Funds" onClose={onClose} />
              <p className="px-5 -mt-2 mb-4 text-sm text-slate">Choose a payment method</p>
              <div className="px-5 pb-2 flex flex-col gap-2">
                {paymentMethods.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => handlePickMethod(m.id)}
                    className="flex items-center gap-3 rounded-xl border border-stone-dark px-4 py-3.5 text-left transition-colors duration-150 hover:bg-stone/50 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
                  >
                    <div className={`size-10 rounded-lg flex items-center justify-center shrink-0 ${m.badgeClass}`}>
                      <m.icon className="size-4" strokeWidth={2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-ink">{m.label}</p>
                      <p className="text-xs text-slate-light">{m.sub}</p>
                    </div>
                    <ChevronLeft className="size-4 text-slate-light rotate-180" />
                  </button>
                ))}
              </div>
              <SheetFooterSpacer />
            </Stage>
          )}

          {/* Step 2 (Add Funds only): choose or enter an amount */}
          {stage === "amount" && (
            <Stage key="amount">
              <SheetHeader
                title="Add Funds"
                onBack={() => setStage("method")}
                onClose={onClose}
              />
              <p className="px-5 -mt-2 mb-4 text-sm text-slate">Select an amount</p>
              <div className="px-5 grid grid-cols-2 gap-2.5 mb-4">
                {PRESETS.map((v) => {
                  const active = amount === v && !customAmount;
                  return (
                    <button
                      key={v}
                      onClick={() => handlePickPreset(v)}
                      className={[
                        "rounded-xl border py-3.5 text-center font-display font-semibold text-base transition-all duration-150 active:scale-[0.98]",
                        active
                          ? "border-bronze bg-bronze/10 text-bronze-dark"
                          : "border-stone-dark text-ink hover:bg-stone/50",
                      ].join(" ")}
                    >
                      SAR {v}
                    </button>
                  );
                })}
              </div>
              <div className="px-5 mb-5">
                <label className="block text-xs font-medium text-slate-light mb-1.5">
                  Or enter a custom amount
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-mono text-slate">
                    SAR
                  </span>
                  <input
                    inputMode="numeric"
                    placeholder="0"
                    value={customAmount}
                    onChange={handleCustomChange}
                    className="w-full h-12 rounded-xl border border-stone-dark pl-12 pr-4 font-mono text-base text-ink focus-visible:outline-none focus:border-bronze transition-colors"
                  />
                </div>
              </div>
              <SheetFooter>
                <Button
                  variant="bronze"
                  fullWidth
                  disabled={!canLeaveAmount}
                  onClick={() => setStage("review")}
                >
                  Continue
                </Button>
              </SheetFooter>
            </Stage>
          )}

          {/* Review — both modes land here before confirming */}
          {stage === "review" && (
            <Stage key="review">
              <SheetHeader
                title={title}
                onBack={isAddFunds ? () => setStage("amount") : undefined}
                onClose={onClose}
              />
              <div className="px-5 pb-2">
                <p className="text-sm text-slate mb-4">
                  {isAddFunds
                    ? `Adding funds via ${methodLabel}.`
                    : isRefund
                    ? "Your remaining balance will be returned to you."
                    : `Paying ${merchant}.`}
                </p>

                <div className="rounded-xl border border-stone-dark divide-y divide-stone-dark overflow-hidden">
                  <ReviewRow label="Current Balance" value={formatSAR(currentBalance)} />
                  {hasAmount && <ReviewRow label="Amount" value={formatSAR(amount)} />}
                  <ReviewRow label="Fees" value="SAR 0.00" muted />
                  <ReviewRow label="Payment Method" value={methodLabel} />
                  <ReviewRow label="Total" value={formatSAR(amount ?? 0)} emphasis />
                </div>
              </div>
              <SheetFooter>
                <Button variant="bronze" fullWidth onClick={handleConfirm}>
                  {isAddFunds ? "Confirm & Pay" : "Confirm"}
                </Button>
              </SheetFooter>
            </Stage>
          )}

          {/* Processing — a believable, timed delay, nothing real */}
          {stage === "processing" && (
            <Stage key="processing">
              <div className="px-6 py-16 flex flex-col items-center text-center">
                <motion.div
                  className="size-14 rounded-full border-[3px] border-stone-dark border-t-bronze mb-6"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                />
                <p className="font-display font-semibold text-base text-ink">
                  Processing your payment
                </p>
                <p className="text-sm text-slate mt-1">This will just take a moment.</p>
              </div>
            </Stage>
          )}

          {/* Success — balance updates live via AnimatedNumber, using the
              frozen result so it doesn't recompute after the parent
              applies the change */}
          {stage === "success" && result && (
            <Stage key="success">
              <div className="px-6 pt-8 pb-6 flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 280, damping: 16, delay: 0.05 }}
                  className="size-16 rounded-full bg-emerald flex items-center justify-center mb-5"
                >
                  <Check className="size-8 text-white" strokeWidth={3} />
                </motion.div>

                <p className="font-mono font-bold text-2xl text-ink mb-1">
                  {isAddFunds ? "+" : "-"}
                  {formatSAR(result.amount)}
                </p>
                <h3 className="font-display font-semibold text-lg text-ink">
                  {isAddFunds ? "Funds added" : isRefund ? "Refund complete" : "Payment successful"}
                </h3>
                <p className="text-sm text-slate mt-1.5">
                  {isAddFunds
                    ? `${formatSAR(result.amount)} added via ${result.method}.`
                    : isRefund
                    ? "Your remaining balance has been returned."
                    : `Paid to ${merchant}.`}
                </p>

                <div className="w-full rounded-xl bg-stone/60 px-4 py-3 mt-6 flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate">
                    New Balance
                  </span>
                  <AnimatedNumber
                    value={result.newBalance}
                    format={(v) => formatSAR(v)}
                    className="font-mono font-semibold text-sm text-ink"
                  />
                </div>
              </div>
              <SheetFooter>
                <Button variant="primary" fullWidth onClick={onClose}>
                  Done
                </Button>
              </SheetFooter>
            </Stage>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function Stage({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function SheetHeader({ title, onBack, onClose }) {
  return (
    <div className="flex items-center justify-between px-5 pt-5 pb-3">
      <div className="w-9">
        {onBack && (
          <button
            onClick={onBack}
            className="size-9 -ml-1.5 rounded-full flex items-center justify-center hover:bg-stone active:scale-90 transition-all focus-visible:outline-none"
            aria-label="Back"
          >
            <ChevronLeft className="size-4 text-slate" />
          </button>
        )}
      </div>
      <h3 className="font-display font-semibold text-base text-ink">{title}</h3>
      <button
        onClick={onClose}
        className="size-9 -mr-1.5 rounded-full flex items-center justify-center hover:bg-stone active:scale-90 transition-all focus-visible:outline-none"
        aria-label="Close"
      >
        <X className="size-4 text-slate" />
      </button>
    </div>
  );
}

function SheetFooter({ children }) {
  return <div className="px-5 pt-2 pb-5">{children}</div>;
}

function SheetFooterSpacer() {
  return <div className="pb-2" />;
}

function ReviewRow({ label, value, muted = false, emphasis = false }) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <span className="text-sm text-slate">{label}</span>
      <span
        className={[
          "font-mono text-sm",
          emphasis ? "font-semibold text-ink text-base" : muted ? "text-slate-light" : "font-medium text-ink",
        ].join(" ")}
      >
        {value}
      </span>
    </div>
  );
}

export default PaymentSheet;
