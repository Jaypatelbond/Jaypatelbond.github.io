import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { Counter, FadeIn, SpotlightCard } from '../components/motion'
import { manifesto, marquee, profile, stats } from '../data'

export function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="relative border-y border-line bg-surface/40 py-6" aria-label="Technologies">
      <div className="mask-fade-x flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused]">
          {items.map((t, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap text-2xl tracking-tight text-muted md:text-3xl">
              {i % 3 === 1 ? <span className="serif-accent text-ink">{t}</span> : t}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* Each word brightens as the paragraph scrolls through the viewport. */
function ScrollFillText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')

  return (
    <p ref={ref} className="text-[clamp(1.7rem,3.6vw,3.3rem)] font-medium leading-[1.15] tracking-[-0.03em]">
      {words.map((w, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        return reduce ? (
          <span key={i}>{w} </span>
        ) : (
          <Word key={i} progress={scrollYProgress} range={[start, end]} highlight={/invisible|trust|inherit\.|crash,/.test(w)}>
            {w}
          </Word>
        )
      })}
    </p>
  )
}

function Word({
  children,
  progress,
  range,
  highlight,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
  highlight: boolean
}) {
  const opacity = useTransform(progress, range, [0.12, 1])
  return (
    <motion.span style={{ opacity }} className={highlight ? 'serif-accent text-accent' : ''}>
      {children}{' '}
    </motion.span>
  )
}

export function About() {
  return (
    <section id="about" className="relative py-28 md:py-40" aria-labelledby="about-title">
      <div className="container-x">
        <div className="eyebrow mb-10 flex items-center gap-3" id="about-title">
          <span className="text-accent">01</span>
          <span className="h-px w-10 bg-line" />
          <span>About</span>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1fr_340px] lg:gap-24">
          <ScrollFillText text={manifesto} />

          <FadeIn className="lg:pt-3">
            <SpotlightCard className="p-3">
              <div className="relative overflow-hidden rounded-[1.25rem]">
                <img
                  src={profile.photo}
                  alt="Portrait of Jay Patel"
                  width={480}
                  height={658}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <div className="font-medium">Jay Patel</div>
                  <div className="text-sm text-muted">M.Tech Cloud Computing, IIT Patna</div>
                </div>
              </div>
              <a
                href="https://www.udemy.com/certificate/UC-40427519-d70a-42d8-9a9c-b11db98432a5/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-between rounded-2xl border border-line px-4 py-3 text-sm transition-colors hover:bg-white/[0.04]"
              >
                <span>
                  <span className="eyebrow block !text-[0.62rem]">Certified · 2025</span>
                  AWS Cloud Practitioner
                </span>
                <span className="text-accent">↗</span>
              </a>
            </SpotlightCard>
          </FadeIn>
        </div>

        <div className="mt-24 grid grid-cols-2 border-t border-line md:mt-32 lg:grid-cols-4">
          {stats.map((s, i) => (
            <FadeIn key={s.label} delay={i * 0.08} className={`border-line py-10 pr-6 ${i > 0 ? 'lg:border-l lg:pl-8' : ''} ${i % 2 === 1 ? 'border-l pl-6 lg:pl-8' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''}`}>
              <div className="display text-[clamp(3rem,6vw,5.2rem)]">
                <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
              </div>
              <div className="mt-3 max-w-[16rem] text-sm text-muted">{s.label}</div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
