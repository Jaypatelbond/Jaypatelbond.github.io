import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { profile } from '../data'
import { lockScroll, scrollToTarget } from '../lib/scroll'
import { Clock, EASE, Magnetic } from './motion'
import { openResume } from './ResumeViewer'

/* ---------------------------------- Preloader ---------------------------------- */

export function Preloader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion()
  // Show the intro once per browser session; repeat visits go straight to the page.
  const [skip] = useState(() => {
    try {
      return reduce || sessionStorage.getItem('intro-seen') === '1'
    } catch {
      return !!reduce
    }
  })
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (skip) {
      onDone()
      return
    }
    try {
      sessionStorage.setItem('intro-seen', '1')
    } catch {
      /* ignore */
    }
    lockScroll(true)
    // Time-based, so throttled timers in a background tab can't drag it out.
    const DURATION = 1300
    const start = performance.now()
    let done = false
    const tick = () => {
      if (done) return
      const t = Math.min(1, (performance.now() - start) / DURATION)
      setCount(Math.round(100 * (1 - Math.pow(1 - t, 3))))
      if (t >= 1) {
        done = true
        setTimeout(() => setLeaving(true), 200)
      }
    }
    const id = setInterval(tick, 30)
    return () => {
      done = true
      clearInterval(id)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <AnimatePresence
      onExitComplete={() => {
        lockScroll(false)
        onDone()
      }}
    >
      {!leaving && !skip && (
        <motion.div
          key="pre"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg p-6 md:p-10"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1, ease: EASE }}
        >
          <div className="eyebrow flex justify-between">
            <span>Jay Patel — Portfolio</span>
            <span>©{new Date().getFullYear()}</span>
          </div>
          <div className="flex items-end justify-between">
            <p className="max-w-xs text-sm text-muted">Compiling 7 years of Android into one page…</p>
            <span className="display text-[22vw] leading-none text-ink md:text-[14vw]">
              {count}
              <span className="text-accent">%</span>
            </span>
          </div>
          <div className="absolute bottom-0 left-0 h-px bg-accent" style={{ width: `${count}%` }} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ---------------------------------- Cursor ---------------------------------- */

export function Cursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hover, setHover] = useState<string | null>(null)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 })

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = (e.target as HTMLElement).closest<HTMLElement>('a, button, [data-cursor]')
      setHover(el ? el.dataset.cursor ?? '' : null)
    }
    // Content moves under a still pointer while scrolling, so re-check what it is over.
    const recheck = () => {
      const el = document.elementFromPoint(x.get(), y.get())?.closest<HTMLElement>('a, button, [data-cursor]')
      setHover(el ? el.dataset.cursor ?? '' : null)
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('scroll', recheck, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', recheck)
    }
  }, [reduce, x, y])

  if (!enabled) return null
  const label = hover && hover.length > 0 ? hover : null
  const size = label ? 88 : hover !== null ? 44 : 12

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full bg-ink text-[11px] font-medium uppercase tracking-wider text-bg mix-blend-difference"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      animate={{ width: size, height: size }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <AnimatePresence>
        {label && (
          <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}>
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ---------------------------------- Nav ---------------------------------- */

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'open-source', label: 'Open source' },
  { id: 'writing', label: 'Writing' },
]

export function Nav() {
  const [active, setActive] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    let last = 0
    return scrollY.on('change', (v) => {
      setHidden(v > last && v > 400 && !open)
      last = v
    })
  }, [scrollY, open])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ;['home', ...links.map((l) => l.id), 'contact'].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    scrollToTarget(`#${id}`)
  }

  return (
    <>
      <motion.div className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-accent" style={{ scaleX: progress }} />
      <motion.header
        className="fixed inset-x-0 top-4 z-[65] px-4"
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 rounded-full border border-line bg-bg/55 py-2 pl-5 pr-2 backdrop-blur-xl"
        >
          <a href="#home" onClick={go('home')} className="flex items-center gap-3" aria-label="Jay Patel, back to top">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-[13px] font-bold text-bg">JP</span>
            <span className="hidden text-sm text-muted sm:inline">
              {profile.location.split(',')[0]} · <Clock timeZone={profile.timezone} />
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${active === l.id ? 'text-ink' : 'text-muted hover:text-ink'}`}
                >
                  {active === l.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault()
                setOpen(false)
                openResume()
              }}
              className="hidden rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-ink lg:inline-flex"
            >
              Résumé
            </a>
            <Magnetic strength={0.25}>
              <a
                href="#contact"
                onClick={go('contact')}
                className="group relative hidden overflow-hidden rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg sm:inline-flex"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
                  Let’s talk
                </span>
                <span className="absolute inset-0 translate-y-full rounded-full bg-accent transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0" />
              </a>
            </Magnetic>
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 h-px w-4 bg-ink transition-transform duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-px w-4 bg-ink transition-transform duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mx-auto mt-2 max-w-[1320px] rounded-3xl border border-line bg-bg/90 p-3 backdrop-blur-xl md:hidden"
            >
              <a
                href="#resume"
                onClick={(e) => {
                  e.preventDefault()
                  setOpen(false)
                  openResume()
                }}
                className="mb-1 flex items-center justify-between rounded-2xl bg-accent px-4 py-4 text-2xl tracking-tight text-bg"
              >
                View résumé <span className="text-base">↗</span>
              </a>
              {[...links, { id: 'contact', label: 'Contact' }].map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="flex items-center justify-between rounded-2xl px-4 py-4 text-2xl tracking-tight hover:bg-white/5"
                >
                  {l.label}
                  <span className="eyebrow">0{i + 1}</span>
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}

/* ---------------------------------- Section header ---------------------------------- */

export function SectionHead({ index, label, title, accent }: { index: string; label: string; title: string; accent?: string }) {
  return (
    <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
      <h2 className="display max-w-3xl text-[clamp(2.6rem,7vw,6rem)]">
        {title} {accent && <span className="serif-accent text-accent">{accent}</span>}
      </h2>
      <div className="eyebrow flex items-center gap-3">
        <span className="text-accent">{index}</span>
        <span className="h-px w-10 bg-line" />
        <span>{label}</span>
      </div>
    </div>
  )
}
