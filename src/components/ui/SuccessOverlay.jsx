import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import Button from "./Button";

/**
 * Full-screen confirmation shown right after a mocked action completes
 * (a payment, a top up, a refund). Dismiss via the button or the backdrop.
 *
 * <SuccessOverlay open={!!info} onClose={...} title="Top up successful" amount="+SAR 100.00" />
 */
function SuccessOverlay({ open, onClose, title, subtitle, amount }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/50 backdrop-blur-sm px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 8 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xs bg-white rounded-2xl shadow-lifted px-7 py-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.12, type: "spring", stiffness: 280, damping: 16 }}
              className="mx-auto mb-5 size-16 rounded-full bg-emerald flex items-center justify-center"
            >
              <Check className="size-8 text-white" strokeWidth={3} />
            </motion.div>

            {amount && (
              <p className="font-mono font-bold text-2xl text-ink mb-1">{amount}</p>
            )}
            <h3 className="font-display font-semibold text-lg text-ink">{title}</h3>
            {subtitle && (
              <p className="text-sm text-slate mt-1.5 leading-relaxed">{subtitle}</p>
            )}

            <Button variant="primary" fullWidth className="mt-6" onClick={onClose}>
              Done
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SuccessOverlay;
