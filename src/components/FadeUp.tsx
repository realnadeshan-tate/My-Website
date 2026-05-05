"use client";

import { useRef, ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp } from "@/lib/animations";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  variants?: object;
}

export default function FadeUp({
  children,
  className = "",
  delay = 0,
  variants,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });

  return (
    <motion.div
      ref={ref}
      variants={variants ?? fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
