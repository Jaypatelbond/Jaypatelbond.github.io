import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { profile } from '../data'
import { lockScroll } from '../lib/scroll'
import { EASE } from './motion'

const OPEN_EVENT = 'resume:open'

/** Opens the résumé viewer from anywhere on the page. */
export function openResume() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

const track = (name: string) => (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.('event', name)

/**
 * Full-screen résumé viewer. Pages are pre-rendered images, so it looks the same on every
 * device (mobile browsers can't show a PDF inline). Once the reader is into the résumé,
 * a bar slides up asking them to download the PDF.
 */
export function ResumeViewer() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [askDownload, setAskDownload] = useState(false)
  const [downloaded, setDownloaded] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)
  const total = profile.resumePages.length

  const close = useCallback(() => {
    setOpen(false)
    if (window.location.hash === '#resume') history.replaceState(null, '', window.location.pathname + window.location.search)
  }, [])

  // open via event or a #resume link
  useEffect(() => {
    const show = () => {
      lastFocus.current = document.activeElement as HTMLElement
      setPage(1)
      setAskDownload(false)
      setOpen(true)
      track('resume_view')
    }
    const onHash = () => window.location.hash === '#resume' && show()
    window.addEventListener(OPEN_EVENT, show)
    window.addEventListener('hashchange', onHash)
    onHash()
    return () => {
      window.removeEventListener(OPEN_EVENT, show)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  // lock page scroll, focus the dialog, Esc to close
  useEffect(() => {
    if (!open) return
    lockScroll(true)
    const t = setTimeout(() => closeRef.current?.focus(), 50)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    // ask after a few seconds even if they don't scroll
    const ask = setTimeout(() => setAskDownload(true), 4000)
    return () => {
      lockScroll(false)
      clearTimeout(t)
      clearTimeout(ask)
      window.removeEventListener('keydown', onKey)
      lastFocus.current?.focus?.()
    }
  }, [open, close])

  const onScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const pages = Array.from(el.querySelectorAll<HTMLElement>('[data-page]'))
    const mid = el.scrollTop + el.clientHeight * 0.4
    const current = pages.findLastIndex((p) => p.offsetTop <= mid)
    setPage(Math.max(1, current + 1))
    if (el.scrollTop > el.clientHeight * 0.35) setAskDownload(true)
  }

  const onDownload = () => {
    setDownloaded(true)
    track('resume_download')
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="resume"
          role="dialog"
          aria-modal="true"
          aria-label="Jay Patel’s résumé"
          className="fixed inset-0 z-[120] flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {/* backdrop */}
          <div className="absolute inset-0 bg-bg/80 backdrop-blur-2xl" onClick={close} aria-hidden />

          {/* header */}
          <motion.header
            initial={reduce ? false : { y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.05 }}
            className="relative z-10 border-b border-line bg-bg/70 backdrop-blur-xl"
          >
            <div className="container-x flex items-center justify-between gap-4 py-3 md:py-4">
              <div className="min-w-0">
                <div className="eyebrow !text-[0.62rem]">Résumé · Updated {profile.resumeUpdated}</div>
                <div className="truncate font-medium">
                  Jay Patel <span className="text-muted">— {profile.role}</span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="eyebrow hidden tabular-nums sm:inline">
                  Page {page} / {total}
                </span>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:text-ink md:inline-flex"
                >
                  Open PDF ↗
                </a>
                <a
                  href={profile.resume}
                  download={profile.resumeFile}
                  onClick={onDownload}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-bg"
                >
                  <DownloadIcon /> <span className="hidden sm:inline">Download</span>
                </a>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close résumé"
                  className="grid h-9 w-9 place-items-center rounded-full border border-line text-lg transition-colors hover:bg-white/5"
                >
                  ×
                </button>
              </div>
            </div>
          </motion.header>

          {/* pages */}
          <div
            ref={scrollRef}
            onScroll={onScroll}
            data-lenis-prevent
            className="relative z-0 flex-1 overflow-y-auto overscroll-contain"
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <div className="mx-auto flex max-w-[860px] flex-col gap-6 px-3 pb-40 pt-6 md:gap-10 md:px-6 md:pt-10">
              {profile.resumePages.map((src, i) => (
                <motion.figure
                  key={src}
                  data-page
                  initial={reduce ? false : { opacity: 0, y: 50, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.12 }}
                  className="relative"
                >
                  <img
                    src={src}
                    alt={`Résumé page ${i + 1} of ${total}`}
                    width={1530}
                    height={1980}
                    className="w-full rounded-lg bg-white shadow-[0_30px_100px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/10 md:rounded-xl"
                  />
                  <figcaption className="eyebrow mt-3 text-center !text-[0.62rem]">
                    {i + 1} / {total}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>

          {/* the download ask */}
          <AnimatePresence>
            {askDownload && (
              <motion.div
                initial={{ y: 120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 120, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                className="pointer-events-none absolute inset-x-0 bottom-4 z-20 px-3 md:bottom-8"
              >
                <div className="pointer-events-auto mx-auto flex max-w-[620px] items-center gap-4 rounded-full border border-white/10 bg-[#121218]/90 py-2 pl-5 pr-2 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl">
                  <span className="relative hidden h-2 w-2 shrink-0 sm:block">
                    <span className="absolute inset-0 animate-ping rounded-full bg-accent/70" />
                    <span className="absolute inset-0 rounded-full bg-accent" />
                  </span>
                  <p className="min-w-0 flex-1 text-sm leading-snug">
                    {downloaded ? (
                      <>Thanks! It’s in your downloads.</>
                    ) : (
                      <>
                        Want a copy for later?{' '}
                        <span className="hidden text-muted sm:inline">PDF · 2 pages · 103 KB</span>
                      </>
                    )}
                  </p>
                  {downloaded ? (
                    <button type="button" onClick={close} className="shrink-0 rounded-full border border-line px-5 py-2.5 text-sm">
                      Back to site
                    </button>
                  ) : (
                    <a
                      href={profile.resume}
                      download={profile.resumeFile}
                      onClick={onDownload}
                      className="group relative inline-flex shrink-0 items-center gap-2 overflow-hidden rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-bg"
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        <DownloadIcon /> Download résumé
                      </span>
                      <span className="absolute inset-0 translate-y-full bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0" />
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" />
    </svg>
  )
}
