"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: "easeOut" },
  },
};

const group: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

type GroupProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "ol";
  // "mount" plays once on load (hero); "view" plays once when scrolled into view.
  trigger?: "mount" | "view";
};

export function RevealGroup({
  children,
  className,
  as = "div",
  trigger = "view",
}: GroupProps) {
  const Tag = as === "ol" ? motion.ol : motion.div;
  const reduced = useReducedMotion();
  const play =
    reduced || trigger === "mount"
      ? { animate: "visible" }
      : { whileInView: "visible", viewport: { once: true } };

  return (
    <Tag
      className={className}
      role={as === "ol" ? "list" : undefined}
      variants={group}
      initial="hidden"
      {...play}
    >
      {children}
    </Tag>
  );
}

const tags = {
  p: motion.p,
  h1: motion.h1,
  a: motion.a,
  li: motion.li,
  div: motion.div,
};

type ItemProps<T extends keyof typeof tags> = {
  as: T;
} & ComponentPropsWithoutRef<T>;

export function RevealItem<T extends keyof typeof tags>({
  as,
  ...props
}: ItemProps<T>) {
  const Tag = tags[as] as typeof motion.div;
  return (
    <Tag
      data-reveal=""
      variants={item}
      {...(props as ComponentPropsWithoutRef<typeof motion.div>)}
    />
  );
}

export function HoverLift({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      {children}
    </motion.div>
  );
}
