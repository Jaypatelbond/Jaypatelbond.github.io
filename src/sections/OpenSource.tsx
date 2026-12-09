import { useEffect, useState } from 'react'
import { SectionHead } from '../components/chrome'
import { FadeIn, SpotlightCard } from '../components/motion'
import { repos, toolkit, type Repo } from '../data'

type RepoStats = Record<string, { stars: number; forks: number; language: string | null }>

const CACHE_KEY = 'gh-repo-stats-v1'

/** Live stars/forks from the public GitHub API, cached for 6 hours per visitor. */
function useRepoStats() {
  const [stats, setStats] = useState<RepoStats>({})
  useEffect(() => {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null')
      if (cached && Date.now() - cached.t < 6 * 3600_000) {
        setStats(cached.data)
        return
      }
    } catch {
      /* storage unavailable */
    }
    fetch('https://api.github.com/users/Jaypatelbond/repos?per_page=100&sort=updated')
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((list: { name: string; stargazers_count: number; forks_count: number; language: string | null }[]) => {
        const data: RepoStats = {}
        list.forEach((r) => (data[r.name.toLowerCase()] = { stars: r.stargazers_count, forks: r.forks_count, language: r.language }))
        setStats(data)
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data }))
        } catch {
          /* ignore */
        }
      })
      .catch(() => {})
  }, [])
  return stats
}

const span: Record<Repo['size'], string> = {
  lg: 'md:col-span-4 md:row-span-2',
  md: 'md:col-span-2 md:row-span-2',
  sm: 'md:col-span-2',
}

export function OpenSource() {
  const stats = useRepoStats()

  return (
    <section id="open-source" className="relative py-28 md:py-40" aria-label="Open source">
      <div className="container-x">
        <SectionHead index="04" label="Open source" title="Built in the" accent="open." />

        <div className="grid auto-rows-[minmax(190px,auto)] gap-4 md:grid-cols-6">
          {repos.map((r, i) => {
            const s = stats[r.repo.toLowerCase()]
            return (
              <FadeIn key={r.repo} delay={i * 0.06} className={span[r.size]}>
                <SpotlightCard className="h-full">
                  <a
                    href={`https://github.com/Jaypatelbond/${r.repo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="Code"
                    className="flex h-full flex-col p-6 md:p-8"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="eyebrow">{s?.language ?? r.tags[0]}</span>
                      <span className="flex items-center gap-3 text-sm text-muted">
                        {/* only worth showing once a repo has some traction */}
                        {s && s.stars >= 5 && (
                          <>
                            <span title="Stars">★ {s.stars}</span>
                            <span title="Forks">⑂ {s.forks}</span>
                          </>
                        )}
                        <span className="text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                      </span>
                    </div>
                    {r.size === 'lg' && <RepoArt />}
                    <h3 className={`mt-auto pt-6 font-semibold tracking-tight ${r.size === 'lg' ? 'text-4xl md:text-6xl' : 'text-2xl md:text-3xl'}`}>
                      {r.name}
                    </h3>
                    <p className={`mt-3 text-muted ${r.size === 'sm' ? 'text-sm' : 'text-[15px] leading-relaxed'}`}>{r.blurb}</p>
                    {r.size !== 'sm' && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {r.tags.map((t) => (
                          <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </a>
                </SpotlightCard>
              </FadeIn>
            )
          })}
        </div>

        <div className="mt-6 flex justify-end">
          <a
            href="https://github.com/Jaypatelbond"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
          >
            Everything on GitHub <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>

        <Toolkit />
      </div>
    </section>
  )
}

/* A terminal-style scan readout for StackSense. */
function RepoArt() {
  const rows = [
    ['com.example.shop', 'Kotlin · Compose', '62 libs'],
    ['com.example.social', 'React Native', '88 libs'],
    ['com.example.wallet', 'Flutter', '41 libs'],
  ]
  return (
    <div aria-hidden className="mt-8 overflow-hidden rounded-2xl border border-line bg-black/40 font-mono text-[12px]">
      <div className="flex gap-1.5 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
      </div>
      <div className="space-y-2 p-4">
        <div className="text-muted">
          <span className="text-accent">$</span> stacksense scan --installed
        </div>
        {rows.map((r) => (
          <div key={r[0]} className="grid grid-cols-[1.4fr_1.2fr_auto] gap-3">
            <span className="truncate text-ink/80">{r[0]}</span>
            <span className="truncate text-accent-2/80">{r[1]}</span>
            <span className="text-muted">{r[2]}</span>
          </div>
        ))}
        <div className="text-muted">
          ✓ done in 1.8s, <span className="text-ink">0 bytes</span> sent off-device
          <span className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 animate-pulse bg-accent" />
        </div>
      </div>
    </div>
  )
}

function Toolkit() {
  return (
    <div className="mt-28 grid gap-10 border-t border-line pt-14 md:mt-36 lg:grid-cols-[280px_1fr]">
      <div>
        <div className="eyebrow">Toolkit</div>
        <p className="mt-4 text-muted">What I reach for, day to day.</p>
      </div>
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
        {toolkit.map((g, i) => (
          <FadeIn key={g.group} delay={i * 0.05}>
            <div className="text-sm text-muted">{g.group}</div>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-sm transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {t}
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
      </div>
    </div>
  )
}
