"use client";

import { motion } from "framer-motion";

export function HangingLamp({ active, color = "#f4f1dc", className = "" }: { active: boolean; color?: string; className?: string }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute left-1/2 top-0 z-0 -translate-x-1/2 ${className}`}>
    <div className="mx-auto h-14 w-px bg-gradient-to-b from-white/25 to-zinc-800 md:h-20" />
    <div className="relative mx-auto h-8 w-16">
      <div className="absolute left-1/2 top-0 h-2 w-3 -translate-x-1/2 rounded-t-sm bg-zinc-700" />
      <div className="absolute inset-x-0 bottom-0 h-7 [clip-path:polygon(32%_0,68%_0,100%_100%,0_100%)] bg-gradient-to-b from-zinc-600 via-zinc-800 to-black shadow-[0_8px_16px_rgba(0,0,0,.8)]" />
      <motion.div animate={{ opacity: active ? 1 : 0.08, boxShadow: active ? `0 0 17px 5px ${color}99` : "0 0 0 transparent" }} transition={{ duration: 0.65 }} className="absolute bottom-[-1px] left-1/2 h-1.5 w-10 -translate-x-1/2 rounded-[50%]" style={{ backgroundColor: active ? color : "#27272a" }} />
    </div>
    <motion.div initial={false} animate={{ opacity: active ? 0.48 : 0 }} transition={{ duration: 0.75, ease: "easeOut" }} className="lamp-cone absolute left-1/2 top-[5.45rem] h-[22rem] w-[20rem] -translate-x-1/2 origin-top md:top-[6.95rem] md:h-[28rem] md:w-[34rem]" style={{ "--lamp-color": color } as React.CSSProperties} />
    <motion.div animate={{ opacity: active ? 0.42 : 0 }} transition={{ duration: 0.75 }} className="absolute left-1/2 top-[25.5rem] h-5 w-64 -translate-x-1/2 rounded-[50%] blur-md md:top-[33rem] md:w-[30rem]" style={{ background: color }} />
  </div>;
}
