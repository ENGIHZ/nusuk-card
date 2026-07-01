import { useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

/**
 * Springs toward `value` and renders the live formatted result. Uses
 * Framer Motion's "motion value as child" support, so the DOM text
 * updates every frame without triggering a React re-render.
 *
 * <AnimatedNumber value={balance} format={(v) => `SAR ${v.toFixed(2)}`} />
 */
function AnimatedNumber({ value, format = (v) => Math.round(v).toLocaleString("en-US"), className = "" }) {
  const spring = useSpring(value, { stiffness: 140, damping: 22, mass: 0.7 });
  const display = useTransform(spring, (v) => format(v));

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return <motion.span className={className}>{display}</motion.span>;
}

export default AnimatedNumber;
