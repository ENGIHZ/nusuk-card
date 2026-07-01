import { motion } from "framer-motion";

/**
 * Wraps a page's content with consistent width, padding, and a soft
 * fade/rise entrance so switching tabs feels alive without being busy.
 */
function PageContainer({ children, title, subtitle, action, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className={`mx-auto max-w-6xl px-4 lg:px-8 py-6 lg:py-10 ${className}`}
    >
      {(title || subtitle || action) && (
        <div className="flex items-start justify-between gap-4 mb-6 lg:mb-8">
          <div>
            {title && (
              <h1 className="font-display font-bold text-2xl lg:text-3xl tracking-tight text-ink">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="mt-1 text-sm text-slate">{subtitle}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </motion.div>
  );
}

export default PageContainer;
