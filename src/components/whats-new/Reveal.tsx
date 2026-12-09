import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";

type Props = HTMLMotionProps<"div"> & {
  staggerChildren?: boolean;
  delay?: number;
};

export function Reveal({ children, staggerChildren = false, delay = 0, ...rest }: Props) {
  const reduce = useReducedMotion();
  if (reduce) {
    const { className, id, style } = rest;
    return (
      <div className={className} id={id} style={style as React.CSSProperties}>
        {children as React.ReactNode}
      </div>
    );
  }
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerChildren ? stagger(0.08) : fadeUp}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, ...rest }: HTMLMotionProps<"div">) {
  const reduce = useReducedMotion();
  if (reduce) {
    const { className, id, style } = rest;
    return (
      <div className={className} id={id} style={style as React.CSSProperties}>
        {children as React.ReactNode}
      </div>
    );
  }
  return (
    <motion.div variants={fadeUp} {...rest}>
      {children}
    </motion.div>
  );
}
