import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef, useState, type FormEvent } from 'react'
import { Clock, Magnetic, RevealText } from '../components/motion'
import { openResume } from '../components/ResumeViewer'
import { profile, socials } from '../data'
import { scrollToTarget } from '../lib/scroll'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `Name: ${f.get('name')}\nEmail: ${f.get('email')}\n\n${f.get('message')}`
    ;(window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.('event', 'generate_lead', { event_label: 'Contact form' })
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Hello from ${f.get('name')}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40" aria-label="Contact">
      <div aria-hidden className="absolute left-1/2 top-1/3 -z-10 h-[60vw] w-[60vw] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="container-x">
        <div className="eyebrow mb-10 flex items-center gap-3">
          <span className="text-accent">06</span>
          <span className="h-px w-10 bg-line" />
          <span>Contact</span>
        </div>

        <h2 className="display text-[clamp(3.2rem,11vw,10.5rem)]">
          <RevealText text="Have an app" className="block" />
          <span className="block">
            <RevealText text="worth" delay={0.1} /> <RevealText text="building?" delay={0.2} className="serif-accent text-accent" />
          </span>
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="flex flex-col justify-between gap-10">
            <p className="max-w-md text-lg text-muted">
              Open to senior Android roles and the occasional interesting collaboration. I usually reply within a day.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Magnetic strength={0.3}>
                <button
                  type="button"
                  onClick={copy}
                  data-cursor={copied ? 'Copied' : 'Copy'}
                  className="group relative grid h-40 w-40 place-items-center rounded-full bg-accent text-center font-medium text-bg md:h-48 md:w-48"
                  aria-label={`Copy email address ${profile.email}`}
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={copied ? 'y' : 'n'}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="leading-tight"
                    >
                      {copied ? 'Copied ✓' : <>Copy<br />my email</>}
                    </motion.span>
                  </AnimatePresence>
                  <span className="absolute inset-0 rounded-full ring-1 ring-accent/50 transition-transform duration-700 group-hover:scale-125 group-hover:opacity-0" />
                </button>
              </Magnetic>
              <div className="flex flex-col items-start gap-3">
                <a href={`mailto:${profile.email}`} className="text-lg underline decoration-line underline-offset-8 transition-colors hover:decoration-accent md:text-2xl">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={openResume}
                  data-cursor="View"
                  className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-white/25 hover:text-ink"
                >
                  View résumé <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </button>
              </div>
            </div>

            <ul className="grid grid-cols-2 gap-x-8 border-t border-line pt-8 sm:grid-cols-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border-b border-line py-3 text-sm text-muted transition-colors hover:text-ink"
                  >
                    {s.label}
                    <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={submit} className="rounded-[2rem] border border-line bg-surface/70 p-6 backdrop-blur md:p-10">
            <div className="eyebrow mb-8">Or write here</div>
            {[
              { id: 'name', label: 'Your name', type: 'text', auto: 'name' },
              { id: 'email', label: 'Your email', type: 'email', auto: 'email' },
            ].map((f) => (
              <Field key={f.id} {...f} />
            ))}
            <div className="relative mt-2">
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder=" "
                className="peer w-full resize-none border-b border-line bg-transparent pb-3 pt-7 outline-none transition-colors focus:border-accent"
              />
              <label
                htmlFor="message"
                className="pointer-events-none absolute left-0 top-7 text-muted transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs"
              >
                What are you building?
              </label>
            </div>
            <button
              type="submit"
              className="group relative mt-10 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-ink px-7 py-4 font-medium text-bg"
            >
              <span className="relative z-10">{sent ? 'Opening your mail app…' : 'Send message'}</span>
              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
              <span className="absolute inset-0 translate-y-full bg-accent transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({ id, label, type, auto }: { id: string; label: string; type: string; auto: string }) {
  return (
    <div className="relative mb-6">
      <input
        id={id}
        name={id}
        type={type}
        required
        autoComplete={auto}
        placeholder=" "
        className="peer w-full border-b border-line bg-transparent pb-3 pt-7 outline-none transition-colors focus:border-accent"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-7 text-muted transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
    </div>
  )
}

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['40%', '0%'])

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line pt-14">
      <div className="container-x eyebrow flex flex-wrap items-center justify-between gap-4">
        <span>© {new Date().getFullYear()} Jay Patel</span>
        <span>
          {profile.location} · <Clock timeZone={profile.timezone} /> IST
        </span>
        <button
          type="button"
          onClick={() => scrollToTarget(0)}
          className="group flex items-center gap-2 uppercase transition-colors hover:text-ink"
        >
          Back to top <span className="transition-transform group-hover:-translate-y-1">↑</span>
        </button>
      </div>
      <motion.div
        aria-hidden
        style={{
          ...(reduce ? {} : { y }),
          backgroundImage: 'linear-gradient(180deg, var(--color-ink) 0%, rgba(237,237,240,0.04) 85%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
        }}
        className="display mt-10 select-none whitespace-nowrap text-center text-[21vw] leading-[0.78] tracking-[-0.06em] text-transparent"
      >
        Jay Patel
      </motion.div>
    </footer>
  )
}
