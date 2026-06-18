"use client";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navItems } from "@/data/portfolio";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
    <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-black/55 px-4 py-3 shadow-2xl backdrop-blur-xl">
      <a href="#home" className="font-display text-sm font-bold tracking-[-.03em]"><span className="text-acid">S</span>AMBHAV<span className="text-acid">_</span></a>
      <div className="hidden items-center gap-1 lg:flex">{navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} className="rounded-full px-3 py-2 text-xs text-zinc-400 transition hover:bg-white/5 hover:text-white">{item}</a>)}</div>
      <button className="p-2 lg:hidden" aria-label="Open menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </nav>
    <AnimatePresence>{open && <motion.div initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} className="mx-auto mt-2 grid max-w-7xl rounded-2xl border border-white/10 bg-black/90 p-3 backdrop-blur-xl lg:hidden">{navItems.map(item => <a key={item} onClick={() => setOpen(false)} href={`#${item.toLowerCase()}`} className="rounded-xl p-3 text-zinc-300 hover:bg-white/5">{item}</a>)}</motion.div>}</AnimatePresence>
  </header>;
}
