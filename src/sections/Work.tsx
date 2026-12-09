import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { SectionHead } from '../components/chrome'
import { apps, type App } from '../data'

export function Work() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section id="work" className="relative py-28 md:py-40" aria-label="Production apps">
      <div className="container-x">
        <SectionHead index="03" label="Selected work" title="Apps in people’s" accent="pockets." />
        <div ref={ref} className="relative">
          {apps.map((a, i) => (
            <Card key={a.name} app={a} i={i} total={apps.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Card({ app, i, total, progress }: { app: App; i: number; total: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const desktop = useIsDesktop()
  const targetScale = 1 - (total - 1 - i) * 0.045
  const scale = useTransform(progress, [i / total, 1], [1, targetScale])
  const dim = useTransform(progress, [i / total, Math.min(1, (i + 1) / total)], [0, i === total - 1 ? 0 : 0.45])

  return (
    <div className="mb-6 md:sticky md:top-24 md:mb-0 md:flex md:h-[88vh] md:items-start md:pt-4" style={{ zIndex: i }}>
      <motion.article
        style={reduce || !desktop ? undefined : { scale, top: i * 18 }}
        className="relative grid w-full origin-top overflow-hidden rounded-[2rem] border border-line bg-surface md:grid-cols-[1.05fr_1fr]"
      >
        {desktop && <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-black" style={{ opacity: dim }} />}

        <div className="relative z-10 flex flex-col p-7 md:p-12">
          <div className="eyebrow flex items-center justify-between">
            <span>{app.client}</span>
            <span className="text-faint">
              {String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
          <h3 className="display mt-6 text-[clamp(2.6rem,6vw,5.5rem)]">{app.name}</h3>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted md:text-base">{app.blurb}</p>

          <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-line pt-6">
            {app.metrics.map((m) => (
              <div key={m.label}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="text-xl font-semibold tracking-tight md:text-3xl" style={{ color: app.hue }}>
                  {m.value}
                </dd>
                <dd className="mt-1 text-xs text-muted md:text-sm">{m.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
            <div className="flex flex-wrap gap-2">
              {app.tags.map((t) => (
                <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                  {t}
                </span>
              ))}
            </div>
            <a
              href={app.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Open"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg"
            >
              Google Play
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
          </div>
        </div>

        <Art app={app} />
      </motion.article>
    </div>
  )
}

/* Abstract product art: layered screens in the app's colour. No real screenshots needed. */
function Art({ app }: { app: App }) {
  return (
    <div
      className="relative hidden min-h-[420px] overflow-hidden md:block"
      style={{ background: `radial-gradient(90% 80% at 70% 30%, ${app.hue}55, transparent 70%), linear-gradient(160deg, #15151b, #0a0a0e)` }}
      aria-hidden
    >
      <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:18px_18px]" />
      <span className="absolute -right-6 -top-10 select-none text-[16rem] leading-none" style={{ color: `${app.hue}30` }}>
        {app.glyph}
      </span>

      <motion.div
        initial={{ y: 80, rotate: -8, opacity: 0 }}
        whileInView={{ y: 0, rotate: -8, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-[-12%] left-[14%] w-[42%] rounded-[1.8rem] border border-white/10 bg-[#0d0d12] p-3 shadow-2xl"
      >
        <MiniScreen hue={app.hue} name={app.name} />
      </motion.div>
      <motion.div
        initial={{ y: 120, rotate: 6, opacity: 0 }}
        whileInView={{ y: 0, rotate: 6, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-[-20%] right-[10%] w-[42%] rounded-[1.8rem] border border-white/10 bg-[#0d0d12] p-3 shadow-2xl"
      >
        <MiniScreen hue={app.hue} name={app.metrics[0].value} alt />
      </motion.div>
    </div>
  )
}

function MiniScreen({ hue, name, alt = false }: { hue: string; name: string; alt?: boolean }) {
  return (
    <div className="aspect-[9/16] overflow-hidden rounded-[1.3rem] bg-[#121218] p-3">
      <div className="h-2 w-10 rounded-full bg-white/20" />
      <div className="mt-3 truncate text-sm font-semibold text-white">{name}</div>
      <div className="mt-3 aspect-video rounded-xl" style={{ background: `linear-gradient(135deg, ${hue}, ${hue}22)` }} />
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="aspect-square rounded-lg bg-white/[0.06]" style={alt && k === 1 ? { background: `${hue}44` } : undefined} />
        ))}
      </div>
      <div className="mt-3 space-y-1.5">
        <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
        <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
      </div>
      <div className="mt-3 h-7 rounded-full" style={{ background: hue }} />
    </div>
  )
}

function useIsDesktop() {
  const [d, setD] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const on = () => setD(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return d
}
