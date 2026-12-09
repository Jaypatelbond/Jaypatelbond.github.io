import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { ShaderBackground } from '../components/ShaderBackground'
import { EASE, Magnetic, RevealText } from '../components/motion'
import { openResume } from '../components/ResumeViewer'
import { apps } from '../data'
import { scrollToTarget } from '../lib/scroll'

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const nameX = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.25])

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] overflow-hidden" aria-label="Introduction">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: bgScale }}>
        <ShaderBackground />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,var(--color-bg))]" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(var(--color-ink)_1px,transparent_1px),linear-gradient(90deg,var(--color-ink)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]"
      />

      <motion.div
        className="container-x relative z-10 grid min-h-[100svh] grid-rows-[1fr_auto] pb-6 pt-32 md:pt-36"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-white/[0.03] py-1.5 pl-2 pr-4 text-sm text-muted backdrop-blur"
            >
              <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-accent/15">
                <span className="absolute h-2 w-2 animate-ping rounded-full bg-accent/60" />
                <span className="h-2 w-2 rounded-full bg-accent" />
              </span>
              Currently shipping on Target’s Android app
            </motion.div>

            {ready && (
              <h1 className="display text-[clamp(2.9rem,7.4vw,7.2rem)]">
                <RevealText text="Android apps" immediate className="block" />
                <span className="block">
                  <RevealText text="built to" immediate delay={0.15} />{' '}
                  <RevealText text="scale, ship" immediate delay={0.3} className="serif-accent text-accent" />
                </span>
                <RevealText text="& stay up." immediate delay={0.45} className="block" />
              </h1>
            )}

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 1, ease: EASE, delay: 0.75 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
            >
              I’m <span className="text-ink">Jay Patel</span>, a senior Android engineer with 7+ years in Kotlin and Jetpack Compose,
              building retail, e-commerce and loyalty apps used by hundreds of thousands of people.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 1, ease: EASE, delay: 0.9 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToTarget('#work')
                  }}
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent px-7 py-4 font-medium text-bg"
                >
                  <span className="relative z-10">See the work</span>
                  <span className="relative z-10 grid h-6 w-6 place-items-center overflow-hidden rounded-full bg-bg text-accent">
                    <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-[150%]">↓</span>
                    <span className="absolute -translate-y-[150%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0">↓</span>
                  </span>
                  <span className="absolute inset-0 -translate-x-full bg-ink transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-0" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#resume"
                  onClick={(e) => {
                    e.preventDefault()
                    openResume()
                  }}
                  data-cursor="View"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-7 py-4 font-medium backdrop-blur transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                >
                  View résumé <span className="text-muted">↗</span>
                </a>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 60, rotateX: 20 }}
            animate={ready ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
            transition={{ duration: 1.6, ease: EASE, delay: 0.4 }}
            className="flex justify-center [perspective:1400px] lg:justify-end"
          >
            <Phone />
          </motion.div>
        </div>

        <div className="mt-16 overflow-hidden">
          <motion.div style={reduce ? undefined : { x: nameX }} className="flex items-end justify-between gap-6 whitespace-nowrap">
            <motion.span
              initial={{ y: '100%' }}
              animate={ready ? { y: '0%' } : undefined}
              transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
              className="display block text-[clamp(4rem,16vw,15rem)] leading-[0.8] text-ink/[0.07] [-webkit-text-stroke:1px_rgba(255,255,255,0.18)]"
              aria-hidden
            >
              Jay Patel — Android
            </motion.span>
          </motion.div>
          <div className="eyebrow mt-4 flex items-center justify-between">
            <span>Kotlin · Jetpack Compose · GraphQL</span>
            <span className="flex items-center gap-2">
              Scroll
              <span className="relative block h-6 w-px overflow-hidden bg-line">
                <motion.span
                  className="absolute left-0 top-0 h-2 w-px bg-accent"
                  animate={reduce ? undefined : { y: [-8, 24] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              </span>
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

/* A tilting phone whose screen cycles through the apps Jay has shipped. */
function Phone() {
  const reduce = useReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 80, damping: 18 })
  const sry = useSpring(ry, { stiffness: 80, damping: 18 })
  const [i, setI] = useState(0)

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setI((n) => (n + 1) % apps.length), 3200)
    const move = (e: PointerEvent) => {
      ry.set((e.clientX / window.innerWidth - 0.5) * 22)
      rx.set(-(e.clientY / window.innerHeight - 0.5) * 16)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      clearInterval(id)
      window.removeEventListener('pointermove', move)
    }
  }, [reduce, rx, ry])

  const app = apps[i]

  return (
    <motion.div
      style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
      className="relative w-[min(78vw,300px)]"
      data-cursor="Hello"
      aria-hidden
    >
      {/* glow */}
      <motion.div
        className="absolute -inset-16 -z-10 rounded-full blur-3xl"
        animate={{ backgroundColor: app.hue }}
        style={{ opacity: 0.28 }}
        transition={{ duration: 1.2 }}
      />
      <div className="relative aspect-[9/19.2] rounded-[3rem] border border-white/15 bg-gradient-to-b from-[#1c1c22] to-[#0b0b0f] p-[10px] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.12)]">
        <div className="relative h-full overflow-hidden rounded-[2.4rem] bg-[#0b0b10]">
          {/* status bar */}
          <div className="flex items-center justify-between px-6 pt-4 text-[10px] font-medium text-white/70">
            <span>9:41</span>
            <span className="h-4 w-4 rounded-full bg-black ring-1 ring-white/10" />
            <span className="flex gap-1">
              <span className="h-2 w-3 rounded-[2px] bg-white/60" />
              <span className="h-2 w-2 rounded-full bg-white/60" />
            </span>
          </div>

          <AnimatePresence mode="popLayout">
            <motion.div
              key={app.name}
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
              transition={{ duration: 0.7, ease: EASE }}
              className="flex h-full flex-col px-4 pb-6 pt-5"
            >
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">Shipped · {String(i + 1).padStart(2, '0')}</div>
              <div className="mt-1 text-2xl font-semibold tracking-tight text-white">{app.name}</div>

              <div
                className="relative mt-4 grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl"
                style={{ background: `radial-gradient(120% 100% at 30% 20%, ${app.hue}, #0b0b10 75%)` }}
              >
                <span className="text-6xl text-white/90 drop-shadow-[0_6px_20px_rgba(0,0,0,0.4)]">{app.glyph}</span>
                <div className="absolute bottom-3 left-3 rounded-full bg-black/40 px-2.5 py-1 text-[9px] uppercase tracking-widest text-white/80 backdrop-blur">
                  Google Play
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {app.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl bg-white/[0.05] px-2 py-2.5">
                    <div className="truncate text-sm font-semibold text-white">{m.value}</div>
                    <div className="truncate text-[9px] text-white/45">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-3 space-y-2">
                {[0.9, 0.7, 0.8].map((w, k) => (
                  <div key={k} className="flex items-center gap-2 rounded-2xl bg-white/[0.03] p-2.5">
                    <span className="h-7 w-7 rounded-xl" style={{ background: `${app.hue}40` }} />
                    <span className="h-2 rounded-full bg-white/15" style={{ width: `${w * 60}%` }} />
                  </div>
                ))}
              </div>

              <div className="mt-auto flex justify-center gap-1.5">
                {apps.map((a, k) => (
                  <span key={a.name} className={`h-1 rounded-full transition-all duration-500 ${k === i ? 'w-6 bg-white' : 'w-1.5 bg-white/25'}`} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        {/* glass sheen */}
        <div className="pointer-events-none absolute inset-0 rounded-[3rem] bg-[linear-gradient(115deg,rgba(255,255,255,0.10)_0%,transparent_35%)]" />
      </div>
    </motion.div>
  )
}
