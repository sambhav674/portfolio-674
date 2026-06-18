"use client";
import { ArrowUpRight, Github } from "lucide-react";
import { TiltCard } from "./tilt-card";

export function ProjectCard({project,index}:{project:any;index:number}) {
  const glow = project.color === "cyan" ? "bg-cyan/20" : project.color === "violet" ? "bg-violet/20" : "bg-acid/20";
  return <TiltCard className={`h-full ${index === 2 ? "lg:col-span-2" : ""}`}><article className="group relative h-full min-h-[430px] overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/75 p-7 shadow-[0_30px_90px_rgba(0,0,0,.55)] backdrop-blur-xl transition-colors hover:border-white/20 md:p-10">
    <div className={`absolute -right-24 -top-24 h-64 w-64 rounded-full blur-[90px] ${glow}`}/>
    <div className="relative flex h-full flex-col" style={{transform:"translateZ(28px)"}}><div className="flex items-start justify-between"><span className="font-mono text-xs text-zinc-500">0{index+1} / FEATURED</span><a href={project.repo} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} repository`} className="rounded-full border border-white/10 bg-white/5 p-2 text-zinc-500 transition hover:border-acid/40 hover:text-acid"><ArrowUpRight className="transition group-hover:rotate-45" size={18}/></a></div><div className="mt-auto"><p className="mb-3 text-xs uppercase tracking-[.22em] text-zinc-500">{project.kicker}</p><h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{project.title}</h3><p className="mt-4 max-w-xl leading-relaxed text-zinc-400">{project.description}</p><div className="my-6 flex flex-wrap gap-2">{project.metrics.map((m:string)=><span key={m} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">{m}</span>)}</div><div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500">{project.stack.map((s:string)=><span key={s}>#{s}</span>)}<a href={project.repo} target="_blank" rel="noreferrer" className="ml-auto inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-acid"><Github size={14}/>Source</a></div></div></div>
  </article></TiltCard>;
}
