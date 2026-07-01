import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, PlusCircle, Headset, PhoneCall, MessageCircle, CircleHelp, X, ChevronRight } from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/ui/Card";
import AnimatedNumber from "../components/ui/AnimatedNumber";
import PaymentSheet from "../components/ui/PaymentSheet";
import TransactionHistorySheet from "../components/ui/TransactionHistorySheet";
import { useToast } from "../components/ui/ToastProvider";
import { mockBalance, recentTransactions, mockPilgrim } from "../lib/mockData";

function formatSAR(amount) {
  const sign = amount < 0 ? "-" : "";
  return `${sign}SAR ${Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const SUPPORT_OPTIONS = [
  {
    id: "call",
    label: "Call Support",
    sub: "Available 24/7",
    icon: PhoneCall,
    toastMessage: "Connecting you to a support agent…",
  },
  {
    id: "chat",
    label: "Live Chat",
    sub: "Typically replies in minutes",
    icon: MessageCircle,
    toastMessage: "Opening live chat…",
  },
  {
    id: "faq",
    label: "FAQs",
    sub: "Common questions, answered",
    icon: CircleHelp,
    toastMessage: "Opening FAQs…",
  },
];

/**
 * Home — the everyday screen a pilgrim opens: balance, quick actions,
 * recent activity. Add Funds opens the same PaymentSheet used in the
 * Journey, so the experience is identical everywhere money moves.
 * Purely mocked and local — no backend, no auth.
 */
function Home() {
  const notify = useToast();
  const [pageLoading, setPageLoading] = useState(true);
  const [balance, setBalance] = useState(mockBalance);
  const [transactions, setTransactions] = useState(recentTransactions);
  const [hidden, setHidden] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [addFundsOpen, setAddFundsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setPageLoading(false), 550);
    return () => window.clearTimeout(t);
  }, []);

  function handleAddFundsComplete({ amount, method, newBalance }) {
    setBalance(newBalance);
    setTransactions((prev) => [
      {
        id: `topup-${Date.now()}`,
        merchant: "Balance Top Up",
        category: "Top up",
        icon: PlusCircle,
        amount,
        time: "Just now",
        status: "Completed",
        method,
      },
      ...prev,
    ]);
    notify("Balance topped up", { type: "success" });
  }

  function handleSupportOption(opt) {
    setSupportOpen(false);
    notify(opt.toastMessage, { type: "info" });
  }

  const firstName = mockPilgrim.name.split(" ")[0];

  return (
    <PageContainer>
      {/* Greeting */}
      <div className="mb-6">
        <p className="text-sm text-slate">Assalamu alaikum,</p>
        <h1 className="font-display font-bold text-2xl tracking-tight text-ink">
          {firstName}
        </h1>
      </div>

      {pageLoading ? (
        <HomeSkeleton />
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {/* Balance card */}
          <Card padding="lg" variant="ink" className="mb-5 relative overflow-hidden">
            <div
              className="pointer-events-none absolute -top-10 -right-10 size-40 rounded-full opacity-20 blur-2xl"
              style={{ background: "radial-gradient(circle, #B08D57 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <div className="relative flex items-center justify-between mb-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-paper/50">
                Nusuk Card Balance
              </p>
              <button
                onClick={() => setHidden((h) => !h)}
                className="p-2.5 -m-2.5 text-paper/50 hover:text-paper/90 active:scale-90 transition-all focus-visible:outline-none"
                aria-label={hidden ? "Show balance" : "Hide balance"}
              >
                {hidden ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>

            <AnimatePresence mode="popLayout">
              {hidden ? (
                <motion.p
                  key="hidden"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                  className="relative font-display font-extrabold text-3xl lg:text-4xl tracking-tight text-paper"
                >
                  SAR • • • •
                </motion.p>
              ) : (
                <motion.div
                  key="visible"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                >
                  <AnimatedNumber
                    value={balance}
                    format={(v) => formatSAR(v)}
                    className="relative block font-display font-extrabold text-3xl lg:text-4xl tracking-tight text-paper"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <p className="relative mt-3 text-xs text-paper/40 font-mono">
              {mockPilgrim.nusukId}
            </p>
          </Card>

          {/* Quick actions */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            <QuickAction icon={PlusCircle} label="Add Funds" onClick={() => setAddFundsOpen(true)} />
            <QuickAction icon={Headset} label="Support" onClick={() => setSupportOpen(true)} />
          </div>

          {/* Recent transactions */}
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-semibold text-base text-ink">
              Recent Transactions
            </h2>
            <button
              onClick={() => setHistoryOpen(true)}
              className="flex items-center gap-0.5 text-xs font-medium text-bronze-dark hover:text-bronze active:scale-95 transition-all py-1 -my-1 focus-visible:outline-none"
            >
              See all
              <ChevronRight className="size-3.5" strokeWidth={2.4} />
            </button>
          </div>

          <Card padding="none" className="divide-y divide-stone-dark overflow-hidden">
            <AnimatePresence initial={false}>
              {transactions.slice(0, 5).map((tx) => (
                <motion.div
                  key={tx.id}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <TransactionRow tx={tx} />
                </motion.div>
              ))}
            </AnimatePresence>
          </Card>
        </motion.div>
      )}

      {/* Support sheet */}
      <AnimatePresence>
        {supportOpen && (
          <SupportSheet onClose={() => setSupportOpen(false)} onSelect={handleSupportOption} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {addFundsOpen && (
          <PaymentSheet
            open={addFundsOpen}
            mode="addFunds"
            currentBalance={balance}
            onClose={() => setAddFundsOpen(false)}
            onComplete={handleAddFundsComplete}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {historyOpen && (
          <TransactionHistorySheet
            open={historyOpen}
            transactions={transactions}
            onClose={() => setHistoryOpen(false)}
          />
        )}
      </AnimatePresence>
    </PageContainer>
  );
}

function HomeSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="skeleton rounded-xl2 h-[124px] mb-5" />
      <div className="grid grid-cols-2 gap-3 mb-8">
        <div className="skeleton rounded-xl2 h-[60px]" />
        <div className="skeleton rounded-xl2 h-[60px]" />
      </div>
      <div className="skeleton rounded-lg h-4 w-40 mb-3" />
      <div className="rounded-xl2 border border-stone-dark overflow-hidden divide-y divide-stone-dark">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3 px-4 py-3.5">
            <div className="skeleton size-10 rounded-full shrink-0" />
            <div className="flex-1">
              <div className="skeleton h-3.5 w-32 rounded mb-2" />
              <div className="skeleton h-3 w-24 rounded" />
            </div>
            <div className="skeleton h-3.5 w-16 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickAction({ icon: Icon, label, loading = false, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="flex items-center gap-3 rounded-xl2 border border-stone-dark bg-white px-4 py-3.5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card active:translate-y-0 active:scale-[0.99] disabled:opacity-70 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
    >
      <div className="size-9 rounded-lg bg-stone flex items-center justify-center shrink-0">
        {loading ? (
          <motion.div
            className="size-4 rounded-full border-2 border-bronze-dark/30 border-t-bronze-dark"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
          />
        ) : (
          <Icon className="size-4 text-bronze-dark" strokeWidth={2} />
        )}
      </div>
      <span className="font-display font-semibold text-sm text-ink">
        {loading ? "Processing…" : label}
      </span>
    </button>
  );
}

const STATUS_DOT = {
  Completed: "bg-emerald",
  Pending: "bg-bronze",
  Failed: "bg-red-500",
};

function TransactionRow({ tx }) {
  const Icon = tx.icon;
  const isCredit = tx.amount > 0;
  const isNeutral = tx.amount === 0;

  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <div className="size-10 rounded-full bg-stone flex items-center justify-center shrink-0">
        <Icon className="size-4 text-slate" strokeWidth={2} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-ink truncate">{tx.merchant}</p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className={`size-1.5 rounded-full shrink-0 ${STATUS_DOT[tx.status] ?? "bg-slate-light"}`} />
          <p className="text-xs text-slate-light truncate">
            {tx.method} · {tx.time}
          </p>
        </div>
      </div>
      <span
        className={[
          "font-mono text-sm font-medium shrink-0",
          isNeutral ? "text-slate-light" : isCredit ? "text-emerald" : "text-ink",
        ].join(" ")}
      >
        {isNeutral ? "—" : formatSAR(tx.amount)}
      </span>
    </div>
  );
}

function SupportSheet({ onClose, onSelect }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/40 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-sm bg-white rounded-t-2xl sm:rounded-2xl shadow-lifted p-5 sm:p-6"
        style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-lg text-ink">Support</h3>
          <button
            onClick={onClose}
            className="size-10 rounded-full flex items-center justify-center hover:bg-stone active:scale-90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            aria-label="Close"
          >
            <X className="size-4 text-slate" />
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {SUPPORT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => onSelect(opt)}
              className="flex items-center gap-3 rounded-xl border border-stone-dark px-3.5 py-3 text-left transition-colors duration-200 hover:bg-stone/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            >
              <div className="size-9 rounded-lg bg-stone flex items-center justify-center shrink-0">
                <opt.icon className="size-4 text-bronze-dark" strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm font-medium text-ink">{opt.label}</p>
                <p className="text-xs text-slate-light">{opt.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Home;
