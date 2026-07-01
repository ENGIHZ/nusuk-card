const VARIANTS = {
  default: "bg-white border border-stone-dark shadow-soft",
  elevated: "bg-white border border-stone-dark shadow-card",
  outline: "bg-transparent border border-stone-dark",
  ink: "bg-ink text-paper border border-ink",
};

const PADDING = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

/**
 * Reusable Card surface. Composes with CardHeader for a consistent
 * eyebrow / title / action row.
 *
 * <Card padding="lg">
 *   <Card.Header eyebrow="Journey" title="Today's rite" />
 *   ...content
 * </Card>
 */
function Card({
  children,
  variant = "default",
  padding = "md",
  interactive = false,
  className = "",
  as = "div",
  ...props
}) {
  const Comp = as;
  return (
    <Comp
      className={[
        "rounded-xl2 transition-all duration-200 ease-out",
        VARIANTS[variant],
        PADDING[padding],
        interactive
          ? "cursor-pointer hover:shadow-card hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]"
          : "",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </Comp>
  );
}

function CardHeader({ eyebrow, title, action, className = "" }) {
  return (
    <div className={`flex items-start justify-between gap-4 ${className}`}>
      <div>
        {eyebrow && (
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate mb-1">
            {eyebrow}
          </p>
        )}
        {title && (
          <h3 className="font-display font-semibold text-lg leading-tight">
            {title}
          </h3>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

Card.Header = CardHeader;

export default Card;
