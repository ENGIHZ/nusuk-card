import { motion } from "framer-motion";
import { X, Receipt } from "lucide-react";
import Button from "./Button";

function formatSAR(amount) {
  const sign = amount < 0 ? "-" : amount > 0 ? "+" : "";
  return `${sign}SAR ${Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const STATUS_STYLES = {
  Completed: "bg-emerald-soft text-emerald",
  Pending: "bg-bronze-light/25 text-bronze-dark",
  Failed: "bg-red-50 text-red-600",
};

/**
 * TransactionHistorySheet — a full record of every mocked transaction so
 * far: merchant, category icon, amount, time, status, and payment method.
 */
function TransactionHistorySheet({ open, transactions = [], onClose }) {
  if (!open) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-ink/50 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md bg-white rounded-t-2xl sm:rounded-2xl shadow-lifted overflow-hidden max-h-[85vh] flex flex-col"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex items-center justify-between px-5 pt-5 pb-3 shrink-0">
          <h3 className="font-display font-semibold text-base text-ink">
            Transaction History
          </h3>
          <button
            onClick={onClose}
            className="size-9 -mr-1.5 rounded-full flex items-center justify-center hover:bg-stone active:scale-90 transition-all focus-visible:outline-none"
            aria-label="Close"
          >
            <X className="size-4 text-slate" />
          </button>
        </div>

        <div className="overflow-y-auto">
          {transactions.length === 0 ? (
            <div className="px-5 py-12 flex flex-col items-center text-center">
              <div className="size-11 rounded-full bg-stone flex items-center justify-center mb-3">
                <Receipt className="size-5 text-slate-light" strokeWidth={2} />
              </div>
              <p className="text-sm text-slate">Nothing to show yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-stone-dark">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center gap-3 px-5 py-3.5">
                  <div className="size-10 rounded-full bg-stone flex items-center justify-center shrink-0">
                    <tx.icon className="size-4 text-bronze-dark" strokeWidth={2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink truncate">{tx.merchant}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span
                        className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${STATUS_STYLES[tx.status] ?? "bg-stone text-slate"}`}
                      >
                        {tx.status}
                      </span>
                      <span className="text-xs text-slate-light">
                        {tx.method} · {tx.time}
                      </span>
                    </div>
                  </div>
                  <span
                    className={[
                      "font-mono text-sm font-medium shrink-0",
                      tx.amount > 0 ? "text-emerald" : tx.amount < 0 ? "text-ink" : "text-slate-light",
                    ].join(" ")}
                  >
                    {tx.amount === 0 ? "—" : formatSAR(tx.amount)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-5 pt-3 pb-5 shrink-0 border-t border-stone-dark">
          <Button variant="primary" fullWidth onClick={onClose}>
            Done
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default TransactionHistorySheet;
