"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";
import { HangingLamp } from "./hanging-lamp";

export function SectionWrapper({ id, eyebrow, title, mood = "lime", children }: { id: string; eyebrow: string; title: string; mood?: "lime" | "cyan" | "violet"; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const active = useInView(ref, { margin: "-32% 0px -32% 0px" });
  const colors = { lime: "#e9fbc8", cyan: "#c9f7ff", violet: "#ded4ff" };
  const accents = { lime: "#b7ff3c", cyan: "#58e8ff", violet: "#9b7bff" };

  return <section ref={ref} id={id} data-active={active} className="relative z-10 scroll-mt-24 overflow-hidden px-5 py-28 md:px-8 md:py-36">
    <HangingLamp active={active} color={colors[mood]} />
    <motion.div aria-hidden="true" animate={{ opacity: active ? 0.13 : 0.02 }} transition={{ duration: 0.8 }} className="absolute inset-x-[8%] top-20 h-[34rem] rounded-[50%] blur-[110px]" style={{ background: accents[mood] }} />
    <motion.div initial={{ opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.7 }} className="relative z-10 mx-auto max-w-7xl">
      <p className="mb-3 font-mono text-xs uppercase tracking-[.3em]" style={{ color: accents[mood] }}>{eyebrow}</p>
      <h2 className="mb-12 max-w-4xl font-display text-4xl font-semibold tracking-[-.05em] md:text-6xl">{title}</h2>
      {children}
    </motion.div>
  </section>;
}
