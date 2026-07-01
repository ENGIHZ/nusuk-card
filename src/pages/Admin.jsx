import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  CreditCard as CardIcon,
  Wallet,
  Receipt,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/ui/Card";
import AnimatedNumber from "../components/ui/AnimatedNumber";
import { adminStats, adminTransactions, weeklyVolume } from "../lib/mockData";

function formatNumber(n) {
  return Math.round(n).toLocaleString("en-US");
}

function formatSAR(amount) {
  const sign = amount < 0 ? "-" : "+";
  return `${sign}SAR ${Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const STATS = [
  {
    id: "pilgrims",
    label: "Active Pilgrims",
    raw: adminStats.activePilgrims,
    format: formatNumber,
    icon: Users,
    trend: "+3.2%",
    trendUp: true,
  },
  {
    id: "cards",
    label: "Active Cards",
    raw: adminStats.activeCards,
    format: formatNumber,
    icon: CardIcon,
    trend: "+2.8%",
    trendUp: true,
  },
  {
    id: "balance",
    label: "Total Balance",
    raw: adminStats.totalBalance,
    format: (v) => `SAR ${formatNumber(v)}`,
    icon: Wallet,
    trend: "-1.4%",
    trendUp: false,
  },
  {
    id: "transactions",
    label: "Total Transactions",
    raw: adminStats.totalTransactions,
    format: formatNumber,
    icon: Receipt,
    trend: "+5.6%",
    trendUp: true,
  },
];

const STATUS_STYLES = {
  Completed: "bg-emerald-soft text-emerald",
  Pending: "bg-bronze-light/25 text-bronze-dark",
  Failed: "bg-red-50 text-red-600",
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

/**
 * Admin Dashboard — an operator-side overview. Everything here is mocked
 * in lib/mockData.js; there's no backend and no live aggregation. A brief
 * skeleton state on mount mimics loading a real analytics snapshot, the
 * stat values count up into place, and the weekly chart's bars grow in.
 */
function Admin() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <PageContainer
      title="Admin Dashboard"
      subtitle="Operator overview across all pilgrims — mocked data for this prototype."
    >
      {loading ? (
        <AdminSkeleton />
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6"
          >
            {STATS.map((stat) => (
              <motion.div key={stat.id} variants={item}>
                <StatCard stat={stat} />
              </motion.div>
            ))}
          </motion.div>

          <Card padding="sm" className="sm:p-6 mb-8">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate mb-1">
                  This week
                </p>
                <h3 className="font-display font-semibold text-base text-ink">
                  Transaction Volume
                </h3>
              </div>
              <span className="font-mono text-sm font-semibold text-ink">
                SAR {formatNumber(weeklyVolume.reduce((s, d) => s + d.value, 0))}
              </span>
            </div>
            <WeeklyChart data={weeklyVolume} />
          </Card>

          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-semibold text-base text-ink">
              Recent Transactions
            </h2>
            <span className="text-xs text-slate-light">
              Showing {adminTransactions.length} of {formatNumber(adminStats.totalTransactions)}
            </span>
          </div>

          <Card padding="none" className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-stone-dark bg-stone/40">
                    <Th>Transaction ID</Th>
                    <Th>Pilgrim</Th>
                    <Th>Group</Th>
                    <Th>Type</Th>
                    <Th align="right">Amount</Th>
                    <Th>Method</Th>
                    <Th>Status</Th>
                    <Th align="right">Date</Th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-dark">
                  {adminTransactions.map((tx) => (
                    <tr
                      key={tx.id}
                      className="transition-colors duration-150 hover:bg-stone/30"
                    >
                      <td className="px-4 py-3 font-mono text-xs text-slate whitespace-nowrap">
                        {tx.id}
                      </td>
                      <td className="px-4 py-3 font-medium text-ink whitespace-nowrap">
                        {tx.pilgrim}
                      </td>
                      <td className="px-4 py-3 text-slate whitespace-nowrap">{tx.group}</td>
                      <td className="px-4 py-3 text-slate whitespace-nowrap">{tx.type}</td>
                      <td
                        className={[
                          "px-4 py-3 text-right font-mono whitespace-nowrap",
                          tx.amount < 0 ? "text-ink" : "text-emerald",
                        ].join(" ")}
                      >
                        {formatSAR(tx.amount)}
                      </td>
                      <td className="px-4 py-3 text-slate whitespace-nowrap">{tx.method}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-flex text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_STYLES[tx.status]}`}
                        >
                          {tx.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right text-slate-light whitespace-nowrap">
                        {tx.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      )}
    </PageContainer>
  );
}

function WeeklyChart({ data }) {
  const max = Math.max(...data.map((d) => d.value));

  return (
    <div className="flex items-end justify-between gap-2 sm:gap-4 h-32">
      {data.map((d, i) => {
        const heightPercent = (d.value / max) * 100;
        const isLast = i === data.length - 1;
        return (
          <div key={d.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
            <div className="relative w-full h-full flex items-end">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${heightPercent}%` }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: "easeOut" }}
                className={`w-full rounded-md ${isLast ? "bg-bronze" : "bg-stone-dark"}`}
              />
            </div>
            <span className={`text-[10px] font-medium ${isLast ? "text-ink" : "text-slate-light"}`}>
              {d.day}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function AdminSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="skeleton rounded-xl2 h-[104px] sm:h-[118px]" />
        ))}
      </div>
      <div className="skeleton rounded-xl2 h-44 mb-8" />
      <div className="skeleton rounded-lg h-4 w-48 mb-3" />
      <div className="skeleton rounded-xl2 h-64" />
    </div>
  );
}

function StatCard({ stat }) {
  const Icon = stat.icon;
  const TrendIcon = stat.trendUp ? TrendingUp : TrendingDown;

  return (
    <Card padding="sm" className="sm:p-6 lg:p-8" interactive>
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div className="size-9 sm:size-10 rounded-lg bg-stone flex items-center justify-center">
          <Icon className="size-4 sm:size-5 text-bronze-dark" strokeWidth={2} />
        </div>
        <span
          className={[
            "inline-flex items-center gap-1 text-[11px] sm:text-xs font-mono font-medium px-1.5 sm:px-2 py-1 rounded-full",
            stat.trendUp ? "bg-emerald-soft text-emerald" : "bg-red-50 text-red-500",
          ].join(" ")}
        >
          <TrendIcon className="size-3" strokeWidth={2.5} />
          {stat.trend}
        </span>
      </div>
      <AnimatedNumber
        value={stat.raw}
        format={stat.format}
        className="block break-words font-display font-bold text-xl sm:text-2xl tracking-tight text-ink"
      />
      <p className="text-xs text-slate mt-1">{stat.label}</p>
    </Card>
  );
}

function Th({ children, align = "left" }) {
  return (
    <th
      className={`px-4 py-3 font-mono text-[11px] uppercase tracking-wider text-slate ${
        align === "right" ? "text-right" : "text-left"
      }`}
    >
      {children}
    </th>
  );
}

export default Admin;
