import { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, AlertTriangle } from "lucide-react";

const ToastContext = createContext(null);

const ICONS = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
};

const ICON_COLORS = {
  success: "text-emerald-light",
  info: "text-bronze-light",
  warning: "text-bronze-light",
};

/**
 * Wrap the app once with <ToastProvider>. Anywhere inside, call
 * `const notify = useToast()` then `notify("Payment successful")`.
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message, opts = {}) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type: opts.type || "success" }]);
      window.setTimeout(() => dismiss(id), opts.duration || 3000);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={notify}>
      {children}

      <div
        className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 z-[80] flex flex-col items-center gap-2 pointer-events-none px-4 w-full sm:w-auto"
        aria-live="polite"
      >
        <AnimatePresence>
          {toasts.map((t) => {
            const Icon = ICONS[t.type];
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="pointer-events-auto flex items-center gap-2.5 bg-ink text-paper rounded-full pl-3 pr-4 py-2.5 shadow-lifted max-w-[calc(100vw-2rem)] sm:max-w-sm"
              >
                <Icon className={`size-4 shrink-0 ${ICON_COLORS[t.type]}`} strokeWidth={2.2} />
                <span className="text-sm font-medium truncate">{t.message}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be called within a <ToastProvider>");
  }
  return ctx;
}
