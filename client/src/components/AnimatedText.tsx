import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "load" — при открытии страницы, "scroll" — когда элемент попадает в кадр */
  trigger?: "load" | "scroll";
  as?: "span" | "p" | "h1" | "h2" | "h3" | "div";
};

/** Плавное появление текста: подъём + проявиение + лёгкое снятие блюра. */
export default function AnimatedText({
  children,
  className,
  delay = 0,
  trigger = "scroll",
  as = "span",
}: Props) {
  const reduce = useReducedMotion();
  const Comp = (motion as unknown as Record<string, typeof motion.span>)[as] ?? motion.span;
  const hidden = reduce
    ? { opacity: 0 }
    : { opacity: 0, y: 18, filter: "blur(6px)" };
  const shown = { opacity: 1, y: 0, filter: "blur(0px)" };
  const transition = { duration: reduce ? 0.25 : 0.65, delay, ease: EASE };

  if (trigger === "load") {
    return (
      <Comp initial={hidden} animate={shown} transition={transition} className={className}>
        {children}
      </Comp>
    );
  }
  return (
    <Comp
      initial={hidden}
      whileInView={shown}
      viewport={{ once: true, margin: "-40px" }}
      transition={transition}
      className={className}
    >
      {children}
    </Comp>
  );
}
