import { forwardRef } from "react";
import { Loader2 } from "lucide-react";

const VARIANTS = {
  primary:
    "bg-ink text-paper hover:bg-ink-soft active:scale-[0.98] shadow-soft",
  bronze:
    "bg-bronze text-paper hover:bg-bronze-dark active:scale-[0.98] shadow-soft",
  outline:
    "bg-transparent text-ink border border-stone-dark hover:border-ink hover:bg-stone/40 active:scale-[0.98]",
  ghost:
    "bg-transparent text-ink hover:bg-stone/50 active:scale-[0.98]",
  danger:
    "bg-transparent text-red-600 hover:bg-red-50 active:scale-[0.98]",
};

const SIZES = {
  sm: "h-10 px-3.5 text-sm gap-1.5 rounded-lg",
  md: "h-12 px-5 text-sm gap-2 rounded-xl",
  lg: "h-14 px-6 text-base gap-2.5 rounded-xl",
};

/**
 * Reusable Button.
 *
 * <Button variant="bronze" icon={ArrowRight} iconPosition="right">
 *   Continue
 * </Button>
 */
const Button = forwardRef(function Button(
  {
    children,
    variant = "primary",
    size = "md",
    icon: Icon,
    iconPosition = "left",
    loading = false,
    disabled = false,
    fullWidth = false,
    as = "button",
    className = "",
    ...props
  },
  ref
) {
  const Comp = as;
  const isDisabled = disabled || loading;

  return (
    <Comp
      ref={ref}
      disabled={as === "button" ? isDisabled : undefined}
      aria-disabled={isDisabled}
      className={[
        "inline-flex items-center justify-center font-display font-semibold",
        "transition-all duration-200 ease-out",
        "disabled:opacity-40 disabled:pointer-events-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
        VARIANTS[variant],
        SIZES[size],
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <Loader2 className="size-4 animate-spin" strokeWidth={2.25} />
      ) : (
        <>
          {Icon && iconPosition === "left" && (
            <Icon className="size-4" strokeWidth={2.25} />
          )}
          {children}
          {Icon && iconPosition === "right" && (
            <Icon className="size-4" strokeWidth={2.25} />
          )}
        </>
      )}
    </Comp>
  );
});

export default Button;
