import { motion, useInView, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { SectionHead } from '../components/chrome'
import { EASE } from '../components/motion'
import { experience, type Role } from '../data'

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.7', 'end 0.6'] })
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 25 })

  return (
    <section id="experience" className="relative py-28 md:py-40" aria-label="Experience">
      <div className="container-x">
        <SectionHead index="02" label="Experience" title="Seven years," accent="four teams." />

        <div className="grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-muted">
              From shipping five apps end to end at a small studio, to leading Android on an enterprise loyalty platform, to working
              inside Target’s 1,500-module codebase.
            </p>
            <div className="mt-8 hidden rounded-2xl border border-line p-5 lg:block">
              <div className="eyebrow">Education</div>
              <div className="mt-3 font-medium">M.Tech, Cloud Computing</div>
              <div className="text-sm text-muted">IIT Patna · 2023–25</div>
              <div className="mt-3 font-medium">B.Tech, Computer Science</div>
              <div className="text-sm text-muted">RTU Kota · 2015–19</div>
            </div>
          </div>

          <ol ref={listRef} className="relative">
            <span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-line" />
            <motion.span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-accent" style={{ scaleY: fill }} />
            {experience.map((r, i) => (
              <RoleItem key={r.company} role={r} first={i === 0} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function RoleItem({ role, first }: { role: Role; first: boolean }) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref, { margin: '-40% 0px -45% 0px' })

  return (
    <li ref={ref} className="relative pb-16 pl-12 last:pb-0 md:pb-20">
      <span
        aria-hidden
        className={`absolute left-0 top-2.5 grid h-[15px] w-[15px] place-items-center rounded-full border transition-colors duration-500 ${inView ? 'border-accent bg-bg' : 'border-line bg-bg'}`}
      >
        <span className={`h-[7px] w-[7px] rounded-full transition-all duration-500 ${inView ? 'scale-100 bg-accent shadow-[0_0_12px_var(--color-accent)]' : 'scale-50 bg-faint'}`} />
      </span>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <div className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className={inView ? 'text-accent' : ''}>{role.period}</span>
          <span>·</span>
          <span>{role.place}</span>
          {first && <span className="rounded-full bg-accent/15 px-2 py-0.5 text-accent">Current</span>}
        </div>
        <h3 className="mt-3 text-[clamp(2rem,4.5vw,3.6rem)] font-semibold leading-none tracking-[-0.04em]">
          {role.company}
          {role.via && <span className="serif-accent text-muted"> via {role.via}</span>}
        </h3>
        <div className="mt-2 text-lg text-muted">{role.title}</div>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {role.points.map((p) => (
            <li key={p} className="rounded-2xl border border-line bg-surface/50 p-4 text-[15px] leading-relaxed text-ink/85">
              {p}
            </li>
          ))}
        </ul>
      </motion.div>
    </li>
  )
}
