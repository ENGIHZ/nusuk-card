import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCheck } from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useToast } from "../components/ui/ToastProvider";
import { initialAlerts } from "../lib/mockData";

/**
 * Alerts — a mocked notification feed. Tapping an alert marks it read;
 * "Mark all as read" clears every unread dot. Local state only.
 */
function Alerts() {
  const notify = useToast();
  const [alerts, setAlerts] = useState(initialAlerts);
  const unreadCount = alerts.filter((a) => a.unread).length;

  function markRead(id) {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, unread: false } : a))
    );
  }

  function markAllRead() {
    setAlerts((prev) => prev.map((a) => ({ ...a, unread: false })));
    notify("All notifications marked as read", { type: "info" });
  }

  return (
    <PageContainer
      title="Alerts"
      subtitle={
        unreadCount > 0
          ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}`
          : "You're all caught up."
      }
      action={
        unreadCount > 0 && (
          <Button variant="outline" size="sm" icon={CheckCheck} onClick={markAllRead}>
            Mark all read
          </Button>
        )
      }
    >
      <div className="flex flex-col gap-3">
        <AnimatePresence initial={false}>
          {alerts.map((alert) => (
            <motion.div
              key={alert.id}
              layout
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <Card
                padding="lg"
                interactive
                onClick={() => markRead(alert.id)}
                className={alert.unread ? "border-bronze/30" : ""}
              >
                <div className="flex items-start gap-4">
                  <div className="size-10 rounded-full bg-stone flex items-center justify-center shrink-0">
                    <alert.icon className="size-4 text-bronze-dark" strokeWidth={2} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-sm text-ink">
                      {alert.title}
                    </h3>
                    <p className="text-sm text-slate mt-1">{alert.body}</p>
                    <p className="text-xs text-slate-light mt-1.5">{alert.time}</p>
                  </div>

                  {alert.unread && (
                    <span className="relative flex size-2 shrink-0 mt-1.5">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-bronze/60 animate-ping" />
                      <span className="relative size-2 rounded-full bg-bronze" aria-label="Unread" />
                    </span>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </PageContainer>
  );
}

export default Alerts;
