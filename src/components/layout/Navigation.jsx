import { motion } from "framer-motion";
import { Fingerprint } from "lucide-react";

/**
 * App-wide navigation. Renders as:
 *  - a slim top header everywhere (wordmark + status)
 *  - a fixed bottom tab bar on mobile
 *  - a left sidebar on desktop (lg and up)
 *
 * navItems: [{ id, label, icon: LucideIcon }]
 */
function Navigation({ navItems, activeId, onNavigate, pilgrimStatus = "Active pilgrim" }) {
  return (
    <>
      <TopHeader pilgrimStatus={pilgrimStatus} />
      <BottomTabBar navItems={navItems} activeId={activeId} onNavigate={onNavigate} />
      <SideBar navItems={navItems} activeId={activeId} onNavigate={onNavigate} />
    </>
  );
}

function TopHeader({ pilgrimStatus }) {
  return (
    <header
      className="sticky top-0 z-30 bg-paper/80 backdrop-blur-md border-b border-stone-dark"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="mx-auto max-w-6xl px-4 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-ink flex items-center justify-center">
            <Fingerprint className="size-4 text-bronze-light" strokeWidth={2} />
          </div>
          <span className="font-display font-bold text-base tracking-tight">
            Nusuk Card
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 rounded-full border border-stone-dark bg-white px-3 py-1.5">
          <span className="size-1.5 rounded-full bg-emerald-light" />
          <span className="text-xs font-medium text-slate">{pilgrimStatus}</span>
        </div>
      </div>
    </header>
  );
}

function BottomTabBar({ navItems, activeId, onNavigate }) {
  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/90 backdrop-blur-md border-t border-stone-dark"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Primary"
    >
      <div className="flex items-stretch justify-around px-1">
        {navItems.map((item) => {
          const isActive = item.id === activeId;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate?.(item.id)}
              className="relative flex flex-col items-center justify-center gap-1 py-3 px-3 min-w-[64px] min-h-[52px] active:scale-95 transition-transform focus-visible:outline-none"
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <motion.span
                  layoutId="bottom-tab-highlight"
                  className="absolute inset-x-2 top-1 bottom-1 rounded-xl bg-stone"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <Icon
                className={`relative size-5 ${isActive ? "text-ink" : "text-slate-light"}`}
                strokeWidth={isActive ? 2.4 : 2}
              />
              <span
                className={`relative text-[10px] font-medium ${
                  isActive ? "text-ink" : "text-slate-light"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function SideBar({ navItems, activeId, onNavigate }) {
  return (
    <aside className="hidden lg:flex fixed top-16 left-0 bottom-0 w-60 flex-col border-r border-stone-dark bg-paper px-3 py-6">
      <div className="flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = item.id === activeId;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate?.(item.id)}
              className={[
                "relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze",
                isActive
                  ? "bg-stone text-ink"
                  : "text-slate hover:bg-stone/50 hover:text-ink",
              ].join(" ")}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="size-4" strokeWidth={isActive ? 2.4 : 2} />
              {item.label}
            </button>
          );
        })}
      </div>
    </aside>
  );
}

export default Navigation;
