"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, GitFork, Search, Star } from "lucide-react";

type Repo = { id:number; name:string; description:string|null; language:string|null; stargazers_count:number; forks_count:number; updated_at:string; html_url:string; homepage:string|null; fork:boolean };
const SELECTED_REPOS = new Set(["finance-dashboard", "personal-assistant", "ai-audit"]);

export function GitHubProjects() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("All");

  useEffect(() => {
    fetch("https://api.github.com/users/sambhav674/repos?per_page=100&sort=updated")
      .then(response => { if (!response.ok) throw Error(); return response.json(); })
      .then(data => setRepos(data.filter((repo: Repo) => !repo.fork && SELECTED_REPOS.has(repo.name.toLowerCase()))))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const languages = useMemo(() => ["All", ...Array.from(new Set(repos.map(repo => repo.language).filter(Boolean) as string[]))], [repos]);
  const filtered = repos.filter(repo => (language === "All" || repo.language === language) && `${repo.name} ${repo.description || ""}`.toLowerCase().includes(query.toLowerCase())).sort((a,b) => +new Date(b.updated_at) - +new Date(a.updated_at));

  return <div>
    <a href="https://github.com/sambhav674" target="_blank" rel="noreferrer" className="mb-8 block overflow-hidden rounded-3xl border border-white/10 bg-black/35 p-5 backdrop-blur-xl transition hover:border-acid/25">
      <div className="mb-4 flex items-center justify-between gap-4"><div><p className="text-xs uppercase tracking-[.22em] text-zinc-500">Contribution signal</p><p className="mt-1 text-sm text-zinc-300">Public GitHub activity · rolling year</p></div><ExternalLink size={17} className="text-zinc-500"/></div>
      <img src="https://ghchart.rshah.org/b7ff3c/sambhav674" alt="Sambhav Vanigota GitHub contribution heatmap" loading="lazy" className="h-auto min-w-[680px] opacity-80 transition hover:opacity-100" />
    </a>

    <div className="mb-8 flex flex-col gap-3 md:flex-row">
      <label className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4"><Search size={17} className="text-zinc-500"/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search selected work..." className="w-full bg-transparent py-3 outline-none placeholder:text-zinc-600"/></label>
      <select aria-label="Filter by language" value={language} onChange={event => setLanguage(event.target.value)} className="rounded-2xl border border-white/10 bg-zinc-950 px-4 py-3 text-sm outline-none">{languages.map(item => <option key={item}>{item}</option>)}</select>
    </div>

    {loading && <div className="grid gap-4 md:grid-cols-3">{Array.from({length:3}).map((_,index) => <div key={index} className="h-60 animate-pulse rounded-3xl border border-white/5 bg-white/[.03]"/>)}</div>}
    {error && <div className="rounded-3xl border border-red-400/20 bg-red-400/5 p-8 text-center text-zinc-400">GitHub is taking a coffee break. <a className="text-white underline" href="https://github.com/sambhav674" target="_blank">View repositories directly</a>.</div>}
    {!loading && !error && <div className="grid gap-4 md:grid-cols-3">{filtered.map(repo => <article key={repo.id} className="group flex min-h-60 flex-col rounded-3xl border border-white/10 bg-black/40 p-6 shadow-[0_25px_70px_rgba(0,0,0,.28)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan/30">
      <div className="flex items-start justify-between gap-4"><span className="rounded-full bg-cyan/10 px-3 py-1 text-[10px] uppercase tracking-widest text-cyan">{repo.language || "Code"}</span><div className="flex gap-3"><a aria-label={`Open ${repo.name} repository`} href={repo.html_url} target="_blank" rel="noreferrer"><ExternalLink size={17}/></a>{repo.homepage && <a aria-label={`${repo.name} live demo`} href={repo.homepage} target="_blank" rel="noreferrer" className="text-acid">Live ↗</a>}</div></div>
      <h3 className="mt-5 font-display text-xl font-semibold">{repo.name.replaceAll("-", " ")}</h3><p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-500">{repo.description || "A selected build from my GitHub workshop."}</p>
      <div className="mt-auto flex items-center gap-4 pt-6 text-xs text-zinc-600"><span className="flex gap-1"><Star size={13}/>{repo.stargazers_count}</span><span className="flex gap-1"><GitFork size={13}/>{repo.forks_count}</span><span className="ml-auto">{new Date(repo.updated_at).toLocaleDateString("en-US",{month:"short",year:"numeric"})}</span></div>
    </article>)}</div>}
    {!loading && !error && filtered.length === 0 && <p className="py-12 text-center text-zinc-500">No selected repositories match that signal.</p>}
  </div>;
}
